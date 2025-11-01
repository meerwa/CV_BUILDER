# api/views.py
from rest_framework import generics, permissions, viewsets, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import action
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from google.oauth2 import id_token
from google.auth.transport import requests
import io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4

from .models import (
    CV, PersonalInfo, ProfileSection, ProfileEntry,
    EducationSection, EducationEntry, ExperienceSection, ExperienceEntry,
    SkillsSection, SkillEntry, ProjectsSection, ProjectEntry,
    CertificatesSection, CertificateEntry, InterestsSection, InterestEntry,
    LanguagesSection, LanguageEntry
)
from .serializers import (
    RegisterSerializer, UserSerializer,
    CVListSerializer, CVCreateSerializer, CVDetailSerializer, CVUpdateSerializer,
    PersonalInfoSerializer,
    ProfileSectionSerializer, ProfileEntrySerializer,
    EducationSectionSerializer, EducationEntrySerializer,
    ExperienceSectionSerializer, ExperienceEntrySerializer,
    SkillsSectionSerializer, SkillEntrySerializer,
    ProjectsSectionSerializer, ProjectEntrySerializer,
    CertificatesSectionSerializer, CertificateEntrySerializer,
    InterestsSectionSerializer, InterestEntrySerializer,
    LanguagesSectionSerializer, LanguageEntrySerializer
)


# ==================== AUTH VIEWS ====================
class RegisterView(generics.CreateAPIView):
    """User registration endpoint"""
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            },
            "access": str(refresh.access_token),
            "refresh": str(refresh)
        }, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    """User login endpoint"""
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username_or_email = request.data.get("username") or request.data.get("email")
        password = request.data.get("password")

        if not username_or_email or not password:
            return Response(
                {"error": "Username/email and password are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Try to find user by username or email
        user = User.objects.filter(username=username_or_email).first() or \
               User.objects.filter(email=username_or_email).first()

        if not user:
            return Response(
                {"error": "Utilisateur non trouvé"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Authenticate user
        user_auth = authenticate(username=user.username, password=password)
        
        if user_auth:
            refresh = RefreshToken.for_user(user_auth)
            return Response({
                "user": {
                    "id": user_auth.id,
                    "username": user_auth.username,
                    "email": user_auth.email
                },
                "access": str(refresh.access_token),
                "refresh": str(refresh)
            })
        
        return Response(
            {"error": "Mot de passe invalide"},
            status=status.HTTP_400_BAD_REQUEST
        )


class GoogleLoginView(APIView):
    """Google OAuth login endpoint"""
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        token = request.data.get('token')
        
        if not token:
            return Response(
                {"error": "Token manquant"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            # ✅ IMPORTANT: Replace with your actual Google OAuth Client ID
            CLIENT_ID = "638012822623-a41joomsaj86l7it7uik0o8hdanfr8t1.apps.googleusercontent.com"
            
            # Verify Google token
            idinfo = id_token.verify_oauth2_token(
                token,
                requests.Request(),
                CLIENT_ID
            )
            
            # ✅ Vérifier que le token n'est pas expiré
            if 'email' not in idinfo:
                return Response(
                    {"error": "Invalid token - no email"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            email = idinfo['email']
            name = idinfo.get('name', email.split('@')[0])
            
            # Get or create user
            user, created = User.objects.get_or_create(
                email=email,
                defaults={
                    "username": email,
                    "first_name": name.split()[0] if name else '',
                    "last_name": ' '.join(name.split()[1:]) if ' ' in name else '',
                }
            )
            
            # Generate tokens
            refresh = RefreshToken.for_user(user)
            
            # ✅ Return correct response format
            return Response({
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                    "first_name": user.first_name,
                    "last_name": user.last_name,
                },
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "message": f"Welcome {name}!"
            }, status=status.HTTP_200_OK)
            
        except ValueError as e:
            # Token is invalid
            return Response(
                {"error": f"Invalid token: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            # Any other error
            print(f"Google OAuth Error: {str(e)}")
            return Response(
                {"error": f"Authentication failed: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )



class UserView(APIView):
    """Get current user info"""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


# ==================== CV VIEWSET ====================
class CVViewSet(viewsets.ModelViewSet):
    """Main CV ViewSet - handles all CV operations"""
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'list':
            return CVListSerializer
        elif self.action == 'create':
            return CVCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return CVUpdateSerializer
        return CVDetailSerializer

    def get_queryset(self):
        return CV.objects.filter(user=self.request.user).select_related(
            'personal_info',
            'profile_section',
            'education_section',
            'experience_section',
            'skills_section',
            'projects_section',
            'certificates_section',
            'interests_section',
            'languages_section'
        ).prefetch_related(
            'profile_section__entries',
            'education_section__entries',
            'experience_section__entries',
            'skills_section__entries',
            'projects_section__entries',
            'certificates_section__entries',
            'interests_section__entries',
            'languages_section__entries'
        )

    def perform_create(self, serializer):
        serializer.save()

    # ==================== SECTION ENDPOINTS ====================
    @action(detail=True, methods=['get', 'put', 'patch'])
    def personal_info(self, request, pk=None):
        """Get or update personal info"""
        cv = self.get_object()
        personal_info, created = PersonalInfo.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = PersonalInfoSerializer(personal_info)
            return Response(serializer.data)
        
        serializer = PersonalInfoSerializer(personal_info, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def profile(self, request, pk=None):
        """Get or update profile section"""
        cv = self.get_object()
        profile_section, created = ProfileSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = ProfileSectionSerializer(profile_section)
            return Response(serializer.data)
        
        serializer = ProfileSectionSerializer(profile_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def education(self, request, pk=None):
        """Get or update education section"""
        cv = self.get_object()
        education_section, created = EducationSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = EducationSectionSerializer(education_section)
            return Response(serializer.data)
        
        serializer = EducationSectionSerializer(education_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def experience(self, request, pk=None):
        """Get or update experience section"""
        cv = self.get_object()
        experience_section, created = ExperienceSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = ExperienceSectionSerializer(experience_section)
            return Response(serializer.data)
        
        serializer = ExperienceSectionSerializer(experience_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        """Download CV as PDF"""
        cv = self.get_object()
        
        # Create PDF
        buffer = io.BytesIO()
        p = canvas.Canvas(buffer, pagesize=A4)
        width, height = A4
        
        # Add CV content
        y = height - 50
        
        # Personal Info
        if hasattr(cv, 'personal_info'):
            pi = cv.personal_info
            if pi.full_name:
                p.setFont("Helvetica-Bold", 24)
                p.drawString(50, y, pi.full_name)
                y -= 30
            
            if pi.professional_title:
                p.setFont("Helvetica", 14)
                p.drawString(50, y, pi.professional_title)
                y -= 40
            
            p.setFont("Helvetica", 10)
            for field, value in [
                ('Phone', pi.phone), 
                ('Email', pi.email), 
                ('Location', pi.location)
            ]:
                if value:
                    p.drawString(50, y, f"{field}: {value}")
                    y -= 15
        
        y -= 20
        
        # Profile
        if hasattr(cv, 'profile_section') and cv.profile_section.entries.exists():
            p.setFont("Helvetica-Bold", 14)
            p.drawString(50, y, cv.profile_section.heading)
            y -= 20
            
            p.setFont("Helvetica", 10)
            for entry in cv.profile_section.entries.filter(visible=True):
                if entry.text:
                    # Wrap text
                    words = entry.text.split()
                    line = ""
                    for word in words:
                        test_line = line + word + " "
                        if p.stringWidth(test_line, "Helvetica", 10) < width - 100:
                            line = test_line
                        else:
                            p.drawString(50, y, line)
                            y -= 15
                            line = word + " "
                            if y < 50:
                                p.showPage()
                                y = height - 50
                    if line:
                        p.drawString(50, y, line)
                        y -= 15
        
        p.showPage()
        p.save()
        buffer.seek(0)
        
        response = HttpResponse(buffer, content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="{cv.title}.pdf"'
        return response


# ==================== ENTRY VIEWSETS ====================
class ProfileEntryViewSet(viewsets.ModelViewSet):
    serializer_class = ProfileEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        profile_section, created = ProfileSection.objects.get_or_create(cv=cv)
        return ProfileEntry.objects.filter(section=profile_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        profile_section, created = ProfileSection.objects.get_or_create(cv=cv)
        serializer.save(section=profile_section)


class EducationEntryViewSet(viewsets.ModelViewSet):
    serializer_class = EducationEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        education_section, created = EducationSection.objects.get_or_create(cv=cv)
        return EducationEntry.objects.filter(section=education_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        education_section, created = EducationSection.objects.get_or_create(cv=cv)
        serializer.save(section=education_section)


# api/views.py - Remplace ces deux classes
class ExperienceEntryViewSet(viewsets.ModelViewSet):
    serializer_class = ExperienceEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        experience_section, created = ExperienceSection.objects.get_or_create(cv=cv)
        return ExperienceEntry.objects.filter(section=experience_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        experience_section, created = ExperienceSection.objects.get_or_create(cv=cv)
        serializer.save(section=experience_section)
    
    def create(self, request, *args, **kwargs):
        """Override create to add better error handling"""
        try:
            # Log incoming data
            print(f"📥 Experience - Incoming data: {request.data}")
            
            # Validate serializer
            serializer = self.get_serializer(data=request.data)
            if not serializer.is_valid():
                print(f"❌ Experience - Validation errors: {serializer.errors}")
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
            # Create entry
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            print(f"✅ Experience - Entry created successfully: {serializer.data}")
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
            
        except Exception as e:
            print(f"❌ Experience - Error creating entry: {str(e)}")
            import traceback
            traceback.print_exc()
            return Response(
                {"error": str(e)}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class SkillEntryViewSet(viewsets.ModelViewSet):
    serializer_class = SkillEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        skills_section, created = SkillsSection.objects.get_or_create(cv=cv)
        return SkillEntry.objects.filter(section=skills_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        skills_section, created = SkillsSection.objects.get_or_create(cv=cv)
        serializer.save(section=skills_section)
    
    def create(self, request, *args, **kwargs):
        """Override create to add better error handling"""
        try:
            # Log incoming data
            print(f"📥 Skill - Incoming data: {request.data}")
            
            # Validate serializer
            serializer = self.get_serializer(data=request.data)
            if not serializer.is_valid():
                print(f"❌ Skill - Validation errors: {serializer.errors}")
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
            # Create entry
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            print(f"✅ Skill - Entry created successfully: {serializer.data}")
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
            
        except Exception as e:
            print(f"❌ Skill - Error creating entry: {str(e)}")
            import traceback
            traceback.print_exc()
            return Response(
                {"error": str(e)}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
class ProjectEntryViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        projects_section, created = ProjectsSection.objects.get_or_create(cv=cv)
        return ProjectEntry.objects.filter(section=projects_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        projects_section, created = ProjectsSection.objects.get_or_create(cv=cv)
        serializer.save(section=projects_section)


class CertificateEntryViewSet(viewsets.ModelViewSet):
    serializer_class = CertificateEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        certificates_section, created = CertificatesSection.objects.get_or_create(cv=cv)
        return CertificateEntry.objects.filter(section=certificates_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        certificates_section, created = CertificatesSection.objects.get_or_create(cv=cv)
        serializer.save(section=certificates_section)


class InterestEntryViewSet(viewsets.ModelViewSet):
    serializer_class = InterestEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        interests_section, created = InterestsSection.objects.get_or_create(cv=cv)
        return InterestEntry.objects.filter(section=interests_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        interests_section, created = InterestsSection.objects.get_or_create(cv=cv)
        serializer.save(section=interests_section)


class LanguageEntryViewSet(viewsets.ModelViewSet):
    serializer_class = LanguageEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        languages_section, created = LanguagesSection.objects.get_or_create(cv=cv)
        return LanguageEntry.objects.filter(section=languages_section)

    def perform_create(self, serializer):
        cv_id = self.kwargs.get('cv_pk')
        cv = get_object_or_404(CV, id=cv_id, user=self.request.user)
        languages_section, created = LanguagesSection.objects.get_or_create(cv=cv)
        serializer.save(section=languages_section)