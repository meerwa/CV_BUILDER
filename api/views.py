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
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import textwrap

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
# api/views.py - SECTION CVViewSet CORRIGÉE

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

    # ==================== DOWNLOAD ENDPOINT ====================
    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        """Download CV as PDF with proper formatting"""
        cv = self.get_object()
        
        # Create PDF buffer
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(
            buffer,
            pagesize=A4,
            rightMargin=2*cm,
            leftMargin=2*cm,
            topMargin=2*cm,
            bottomMargin=2*cm
        )
        
        # Container for PDF elements
        elements = []
        
        # Styles
        styles = getSampleStyleSheet()
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#1e3a5f'),
            spaceAfter=6,
            fontName='Helvetica-Bold'
        )
        subtitle_style = ParagraphStyle(
            'CustomSubtitle',
            parent=styles['Normal'],
            fontSize=14,
            textColor=colors.HexColor('#666666'),
            spaceAfter=12
        )
        heading_style = ParagraphStyle(
            'CustomHeading',
            parent=styles['Heading2'],
            fontSize=16,
            textColor=colors.HexColor('#1e3a5f'),
            spaceAfter=8,
            spaceBefore=12,
            fontName='Helvetica-Bold',
            borderColor=colors.HexColor('#1e3a5f'),
            borderWidth=2,
            borderPadding=4
        )
        normal_style = ParagraphStyle(
            'CustomNormal',
            parent=styles['Normal'],
            fontSize=10,
            leading=14
        )
        
        # ===== PERSONAL INFO =====
        if hasattr(cv, 'personal_info'):
            pi = cv.personal_info
            
            # Name and Title
            if pi.full_name:
                elements.append(Paragraph(pi.full_name, title_style))
            if pi.professional_title:
                elements.append(Paragraph(pi.professional_title, subtitle_style))
            
            # Contact Info
            contact_data = []
            if pi.email:
                contact_data.append(['Email:', pi.email])
            if pi.phone:
                contact_data.append(['Phone:', pi.phone])
            if pi.location:
                contact_data.append(['Location:', pi.location])
            
            if contact_data:
                contact_table = Table(contact_data, colWidths=[3*cm, 12*cm])
                contact_table.setStyle(TableStyle([
                    ('FONT', (0, 0), (0, -1), 'Helvetica-Bold', 9),
                    ('FONT', (1, 0), (1, -1), 'Helvetica', 9),
                    ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#333333')),
                    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                    ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ]))
                elements.append(contact_table)
                elements.append(Spacer(1, 0.3*cm))
        
        # ===== PROFILE SECTION =====
        if hasattr(cv, 'profile_section') and cv.profile_section.entries.filter(visible=True).exists():
            elements.append(Paragraph(cv.profile_section.heading or 'Profile', heading_style))
            for entry in cv.profile_section.entries.filter(visible=True):
                if entry.text:
                    elements.append(Paragraph(entry.text, normal_style))
                    elements.append(Spacer(1, 0.2*cm))
        
        # ===== EXPERIENCE SECTION =====
        if hasattr(cv, 'experience_section') and cv.experience_section.entries.filter(visible=True).exists():
            elements.append(Paragraph(cv.experience_section.heading or 'Professional Experience', heading_style))
            for entry in cv.experience_section.entries.filter(visible=True).order_by('-start_date'):
                # Job title and dates
                date_str = f"{entry.start_date.strftime('%b %Y') if entry.start_date else ''} - {'Present' if entry.is_current else entry.end_date.strftime('%b %Y') if entry.end_date else ''}"
                job_info = f"<b>{entry.job_title}</b> | {date_str}"
                elements.append(Paragraph(job_info, normal_style))
                
                # Company and location
                company_info = entry.employer
                if entry.location:
                    company_info += f" • {entry.location}"
                elements.append(Paragraph(company_info, normal_style))
                
                # Description
                if entry.description:
                    elements.append(Spacer(1, 0.1*cm))
                    elements.append(Paragraph(entry.description, normal_style))
                
                elements.append(Spacer(1, 0.3*cm))
        
        # ===== EDUCATION SECTION =====
        if hasattr(cv, 'education_section') and cv.education_section.entries.filter(visible=True).exists():
            elements.append(Paragraph(cv.education_section.heading or 'Education', heading_style))
            for entry in cv.education_section.entries.filter(visible=True).order_by('-start_date'):
                date_str = f"{entry.start_date.strftime('%b %Y') if entry.start_date else ''} - {'Present' if entry.is_current else entry.end_date.strftime('%b %Y') if entry.end_date else ''}"
                edu_info = f"<b>{entry.degree}</b> | {date_str}"
                elements.append(Paragraph(edu_info, normal_style))
                elements.append(Paragraph(entry.school, normal_style))
                
                if entry.description:
                    elements.append(Spacer(1, 0.1*cm))
                    elements.append(Paragraph(entry.description, normal_style))
                
                elements.append(Spacer(1, 0.3*cm))
        
        # ===== SKILLS SECTION =====
        if hasattr(cv, 'skills_section') and cv.skills_section.entries.filter(visible=True).exists():
            elements.append(Paragraph(cv.skills_section.heading or 'Skills', heading_style))
            skills_text = ', '.join([entry.skill for entry in cv.skills_section.entries.filter(visible=True)])
            elements.append(Paragraph(skills_text, normal_style))
            elements.append(Spacer(1, 0.3*cm))
        
        # ===== PROJECTS SECTION =====
        if hasattr(cv, 'projects_section') and cv.projects_section.entries.filter(visible=True).exists():
            elements.append(Paragraph(cv.projects_section.heading or 'Projects', heading_style))
            for entry in cv.projects_section.entries.filter(visible=True).order_by('-start_date'):
                project_info = f"<b>{entry.project_title}</b>"
                elements.append(Paragraph(project_info, normal_style))
                
                if entry.subtitle:
                    elements.append(Paragraph(entry.subtitle, normal_style))
                
                if entry.description:
                    elements.append(Spacer(1, 0.1*cm))
                    elements.append(Paragraph(entry.description, normal_style))
                
                elements.append(Spacer(1, 0.3*cm))
        
        # ===== LANGUAGES SECTION =====
        if hasattr(cv, 'languages_section') and cv.languages_section.entries.filter(visible=True).exists():
            elements.append(Paragraph(cv.languages_section.heading or 'Languages', heading_style))
            languages_data = [[entry.language, entry.get_language_level_display() or ''] 
                             for entry in cv.languages_section.entries.filter(visible=True)]
            if languages_data:
                lang_table = Table(languages_data, colWidths=[8*cm, 7*cm])
                lang_table.setStyle(TableStyle([
                    ('FONT', (0, 0), (-1, -1), 'Helvetica', 9),
                    ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#333333')),
                    ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ]))
                elements.append(lang_table)
        
        # Build PDF
        doc.build(elements)
        buffer.seek(0)
        
        # Return PDF response
        response = HttpResponse(buffer, content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="{cv.title}.pdf"'
        return response
@action(detail=True, methods=['get'])
def download(self, request, pk=None):
    """Download CV as PDF with proper formatting"""
    cv = self.get_object()
    
    # Create PDF buffer
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=2*cm,
        leftMargin=2*cm,
        topMargin=2*cm,
        bottomMargin=2*cm
    )
    
    # Container for PDF elements
    elements = []
    
    # Styles
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#1e3a5f'),
        spaceAfter=6,
        fontName='Helvetica-Bold'
    )
    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Normal'],
        fontSize=14,
        textColor=colors.HexColor('#666666'),
        spaceAfter=12
    )
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=16,
        textColor=colors.HexColor('#1e3a5f'),
        spaceAfter=8,
        spaceBefore=12,
        fontName='Helvetica-Bold',
        borderColor=colors.HexColor('#1e3a5f'),
        borderWidth=2,
        borderPadding=4
    )
    normal_style = ParagraphStyle(
        'CustomNormal',
        parent=styles['Normal'],
        fontSize=10,
        leading=14
    )
    
    # ===== PERSONAL INFO =====
    if hasattr(cv, 'personal_info'):
        pi = cv.personal_info
        
        # Name and Title
        if pi.full_name:
            elements.append(Paragraph(pi.full_name, title_style))
        if pi.professional_title:
            elements.append(Paragraph(pi.professional_title, subtitle_style))
        
        # Contact Info
        contact_data = []
        if pi.email:
            contact_data.append(['Email:', pi.email])
        if pi.phone:
            contact_data.append(['Phone:', pi.phone])
        if pi.location:
            contact_data.append(['Location:', pi.location])
        
        if contact_data:
            contact_table = Table(contact_data, colWidths=[3*cm, 12*cm])
            contact_table.setStyle(TableStyle([
                ('FONT', (0, 0), (0, -1), 'Helvetica-Bold', 9),
                ('FONT', (1, 0), (1, -1), 'Helvetica', 9),
                ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#333333')),
                ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ]))
            elements.append(contact_table)
            elements.append(Spacer(1, 0.3*cm))
    
    # ===== PROFILE SECTION =====
    if hasattr(cv, 'profile_section') and cv.profile_section.entries.filter(visible=True).exists():
        elements.append(Paragraph(cv.profile_section.heading or 'Profile', heading_style))
        for entry in cv.profile_section.entries.filter(visible=True):
            if entry.text:
                elements.append(Paragraph(entry.text, normal_style))
                elements.append(Spacer(1, 0.2*cm))
    
    # ===== EXPERIENCE SECTION =====
    if hasattr(cv, 'experience_section') and cv.experience_section.entries.filter(visible=True).exists():
        elements.append(Paragraph(cv.experience_section.heading or 'Professional Experience', heading_style))
        for entry in cv.experience_section.entries.filter(visible=True).order_by('-start_date'):
            # Job title and dates
            date_str = f"{entry.start_date.strftime('%b %Y') if entry.start_date else ''} - {'Present' if entry.is_current else entry.end_date.strftime('%b %Y') if entry.end_date else ''}"
            job_info = f"<b>{entry.job_title}</b> | {date_str}"
            elements.append(Paragraph(job_info, normal_style))
            
            # Company and location
            company_info = entry.employer
            if entry.location:
                company_info += f" • {entry.location}"
            elements.append(Paragraph(company_info, normal_style))
            
            # Description
            if entry.description:
                elements.append(Spacer(1, 0.1*cm))
                elements.append(Paragraph(entry.description, normal_style))
            
            elements.append(Spacer(1, 0.3*cm))
    
    # ===== EDUCATION SECTION =====
    if hasattr(cv, 'education_section') and cv.education_section.entries.filter(visible=True).exists():
        elements.append(Paragraph(cv.education_section.heading or 'Education', heading_style))
        for entry in cv.education_section.entries.filter(visible=True).order_by('-start_date'):
            date_str = f"{entry.start_date.strftime('%b %Y') if entry.start_date else ''} - {' Present' if entry.is_current else entry.end_date.strftime('%b %Y') if entry.end_date else ''}"
            edu_info = f"<b>{entry.degree}</b> | {date_str}"
            elements.append(Paragraph(edu_info, normal_style))
            elements.append(Paragraph(entry.school, normal_style))
            
            if entry.description:
                elements.append(Spacer(1, 0.1*cm))
                elements.append(Paragraph(entry.description, normal_style))
            
            elements.append(Spacer(1, 0.3*cm))
    
    # ===== SKILLS SECTION =====
    if hasattr(cv, 'skills_section') and cv.skills_section.entries.filter(visible=True).exists():
        elements.append(Paragraph(cv.skills_section.heading or 'Skills', heading_style))
        skills_text = ', '.join([entry.skill for entry in cv.skills_section.entries.filter(visible=True)])
        elements.append(Paragraph(skills_text, normal_style))
        elements.append(Spacer(1, 0.3*cm))
    
    # ===== PROJECTS SECTION =====
    if hasattr(cv, 'projects_section') and cv.projects_section.entries.filter(visible=True).exists():
        elements.append(Paragraph(cv.projects_section.heading or 'Projects', heading_style))
        for entry in cv.projects_section.entries.filter(visible=True).order_by('-start_date'):
            project_info = f"<b>{entry.project_title}</b>"
            elements.append(Paragraph(project_info, normal_style))
            
            if entry.subtitle:
                elements.append(Paragraph(entry.subtitle, normal_style))
            
            if entry.description:
                elements.append(Spacer(1, 0.1*cm))
                elements.append(Paragraph(entry.description, normal_style))
            
            elements.append(Spacer(1, 0.3*cm))
    
    # ===== LANGUAGES SECTION =====
    if hasattr(cv, 'languages_section') and cv.languages_section.entries.filter(visible=True).exists():
        elements.append(Paragraph(cv.languages_section.heading or 'Languages', heading_style))
        languages_data = [[entry.language, entry.get_language_level_display() or ''] 
                         for entry in cv.languages_section.entries.filter(visible=True)]
        if languages_data:
            lang_table = Table(languages_data, colWidths=[8*cm, 7*cm])
            lang_table.setStyle(TableStyle([
                ('FONT', (0, 0), (-1, -1), 'Helvetica', 9),
                ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#333333')),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ]))
            elements.append(lang_table)
    
    # Build PDF
    doc.build(elements)
    buffer.seek(0)
    
    # Return PDF response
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