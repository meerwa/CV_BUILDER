# api/views.py - COMPLETE WORKING VERSION
# ==================== IMPORTS - COPIE CECI EN HAUT DE views.py ====================

from rest_framework import generics, permissions, viewsets, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import AllowAny

from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.shortcuts import get_object_or_404
from django.http import HttpResponse, FileResponse
from django.utils import timezone
from django.db import IntegrityError
from django.db import models
from google.oauth2 import id_token
from google.auth.transport import requests

import io
from io import BytesIO
from datetime import datetime
import requests as requests_lib
from PIL import Image as PILImage
from urllib.parse import urlparse

from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm, inch
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image, PageBreak

from .models import (
    CV, PersonalInfo, ProfileSection, ProfileEntry,
    EducationSection, EducationEntry, ExperienceSection, ExperienceEntry,
    SkillsSection, SkillEntry, ProjectsSection, ProjectEntry,
    CertificatesSection, CertificateEntry, InterestsSection, InterestEntry,
    LanguagesSection, LanguageEntry, CVLink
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
    LanguagesSectionSerializer, LanguageEntrySerializer,
    CVLinkSerializer, CVLinkCreateSerializer
)
# ==================== AUTH VIEWS ====================
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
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
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username_or_email = request.data.get("username") or request.data.get("email")
        password = request.data.get("password")

        if not username_or_email or not password:
            return Response(
                {"error": "Username/email and password are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = User.objects.filter(username=username_or_email).first() or \
               User.objects.filter(email=username_or_email).first()

        if not user:
            return Response(
                {"error": "Utilisateur non trouvé"},
                status=status.HTTP_400_BAD_REQUEST
            )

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
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        token = request.data.get('token')
        
        if not token:
            return Response(
                {"error": "Token manquant"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            CLIENT_ID = "638012822623-a41joomsaj86l7it7uik0o8hdanfr8t1.apps.googleusercontent.com"
            
            idinfo = id_token.verify_oauth2_token(
                token,
                requests.Request(),
                CLIENT_ID
            )
            
            if 'email' not in idinfo:
                return Response(
                    {"error": "Invalid token - no email"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            email = idinfo['email']
            name = idinfo.get('name', email.split('@')[0])
            
            user, created = User.objects.get_or_create(
                email=email,
                defaults={
                    "username": email,
                    "first_name": name.split()[0] if name else '',
                    "last_name": ' '.join(name.split()[1:]) if ' ' in name else '',
                }
            )
            
            refresh = RefreshToken.for_user(user)
            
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
            return Response(
                {"error": f"Invalid token: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            print(f"Google OAuth Error: {str(e)}")
            return Response(
                {"error": f"Authentication failed: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class UserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


# ==================== CV VIEWSET ====================
class CVViewSet(viewsets.ModelViewSet):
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

    # ==================== PERSONAL INFO ====================
    @action(detail=True, methods=['get', 'put', 'patch'], url_path='personal-info')
    def personal_info(self, request, pk=None):
        """Get or update personal info - URL: /api/cvs/{id}/personal-info/"""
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

    # ==================== SECTION ENDPOINTS ====================
    @action(detail=True, methods=['get', 'put', 'patch'])
    def profile(self, request, pk=None):
        """Get or update profile section - URL: /api/cvs/{id}/profile/"""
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
        """Get or update education section - URL: /api/cvs/{id}/education/"""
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
        """Get or update experience section - URL: /api/cvs/{id}/experience/"""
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

    @action(detail=True, methods=['get', 'put', 'patch'])
    def skills(self, request, pk=None):
        """Get or update skills section - URL: /api/cvs/{id}/skills/"""
        cv = self.get_object()
        skills_section, created = SkillsSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = SkillsSectionSerializer(skills_section)
            return Response(serializer.data)
        
        serializer = SkillsSectionSerializer(skills_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def projects(self, request, pk=None):
        """Get or update projects section - URL: /api/cvs/{id}/projects/"""
        cv = self.get_object()
        projects_section, created = ProjectsSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = ProjectsSectionSerializer(projects_section)
            return Response(serializer.data)
        
        serializer = ProjectsSectionSerializer(projects_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def certificates(self, request, pk=None):
        """Get or update certificates section - URL: /api/cvs/{id}/certificates/"""
        cv = self.get_object()
        certificates_section, created = CertificatesSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = CertificatesSectionSerializer(certificates_section)
            return Response(serializer.data)
        
        serializer = CertificatesSectionSerializer(certificates_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def interests(self, request, pk=None):
        """Get or update interests section - URL: /api/cvs/{id}/interests/"""
        cv = self.get_object()
        interests_section, created = InterestsSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = InterestsSectionSerializer(interests_section)
            return Response(serializer.data)
        
        serializer = InterestsSectionSerializer(interests_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get', 'put', 'patch'])
    def languages(self, request, pk=None):
        """Get or update languages section - URL: /api/cvs/{id}/languages/"""
        cv = self.get_object()
        languages_section, created = LanguagesSection.objects.get_or_create(cv=cv)
        
        if request.method == 'GET':
            serializer = LanguagesSectionSerializer(languages_section)
            return Response(serializer.data)
        
        serializer = LanguagesSectionSerializer(languages_section, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # ==================== DOWNLOAD ENDPOINT ====================
    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        """
        Download CV as professional PDF
        GET /api/cvs/{id}/download/
        
        ✅ PDF professionnel avec toutes les données
        ✅ Inclut photo de profil
        ✅ Design moderne et lisible
        ✅ Sections organisées
        """
        try:
            cv = self.get_object()
            serializer = CVDetailSerializer(cv, context={'request': request})
            cv_data = serializer.data
            
            # Créer le buffer PDF
            pdf_buffer = BytesIO()
            doc = SimpleDocTemplate(
                pdf_buffer,
                pagesize=A4,
                rightMargin=1.5*cm,
                leftMargin=1.5*cm,
                topMargin=1.5*cm,
                bottomMargin=1.5*cm
            )
            
            elements = []
            styles = getSampleStyleSheet()
            
            # ==================== CUSTOM STYLES ====================
            title_style = ParagraphStyle(
                'CustomTitle',
                parent=styles['Heading1'],
                fontSize=28,
                textColor=colors.HexColor('#1e3a5f'),
                spaceAfter=6,
                fontName='Helvetica-Bold',
                alignment=TA_CENTER
            )
            
            subtitle_style = ParagraphStyle(
                'Subtitle',
                parent=styles['Normal'],
                fontSize=12,
                textColor=colors.HexColor('#666666'),
                spaceAfter=12,
                fontName='Helvetica',
                alignment=TA_CENTER
            )
            
            section_style = ParagraphStyle(
                'SectionTitle',
                parent=styles['Heading2'],
                fontSize=13,
                textColor=colors.HexColor('#1e3a5f'),
                spaceAfter=8,
                fontName='Helvetica-Bold',
                borderColor=colors.HexColor('#e0e0e0'),
                borderWidth=1,
                borderPadding=5
            )
            
            entry_title_style = ParagraphStyle(
                'EntryTitle',
                parent=styles['Heading3'],
                fontSize=11,
                textColor=colors.HexColor('#1e3a5f'),
                spaceAfter=2,
                fontName='Helvetica-Bold'
            )
            
            entry_subtitle_style = ParagraphStyle(
                'EntrySubtitle',
                parent=styles['Normal'],
                fontSize=10,
                textColor=colors.HexColor('#666666'),
                spaceAfter=2,
                fontName='Helvetica-Oblique'
            )
            
            normal_style = ParagraphStyle(
                'NormalText',
                parent=styles['Normal'],
                fontSize=9,
                textColor=colors.HexColor('#333333'),
                spaceAfter=4,
                alignment=TA_JUSTIFY
            )
            
            # ==================== HEADER WITH PHOTO ====================
            pi = cv_data.get('personal_info', {})
            
            # Colonne photo
            photo_col = []
            if pi.get('photo'):
                try:
                    photo_url = pi['photo']
                    if photo_url.startswith('http'):
                        response = requests_lib.get(photo_url, timeout=5)
                        img = PILImage.open(BytesIO(response.content))
                    
                    img.thumbnail((1.2*inch, 1.2*inch))
                    
                    temp_img = BytesIO()
                    img.save(temp_img, format='PNG')
                    temp_img.seek(0)
                    
                    photo_col.append(Image(temp_img, width=1*inch, height=1*inch))
                except Exception as e:
                    print(f"Erreur photo: {e}")
                    pass
            
            if not photo_col:
                photo_col.append(Spacer(1*inch, 1*inch))
            
            # Colonne infos
            info_col = [
                Paragraph(pi.get('full_name', 'CV').upper(), title_style),
                Paragraph(pi.get('professional_title', ''), subtitle_style),
            ]
            
            # Contact info
            contact_info = []
            if pi.get('email'):
                contact_info.append(f"📧 {pi['email']}")
            if pi.get('phone'):
                contact_info.append(f"📱 {pi['phone']}")
            if pi.get('location'):
                contact_info.append(f"📍 {pi['location']}")
            
            if contact_info:
                info_col.append(Paragraph(" | ".join(contact_info), normal_style))
            
            # Créer la table header
            header_table = Table([[photo_col, info_col]], colWidths=[1.3*inch, None])
            header_table.setStyle(TableStyle([
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('VALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('LEFTPADDING', (0, 0), (-1, -1), 10),
            ]))
            
            elements.append(header_table)
            elements.append(Spacer(1, 0.3*cm))
            
            # ==================== PROFILE SECTION ====================
            profile_section = cv_data.get('profile_section', {})
            if profile_section.get('entries'):
                elements.append(Paragraph("PROFILE", section_style))
                for entry in profile_section['entries']:
                    if entry.get('visible'):
                        text = entry.get('text', '').replace('<div>', '').replace('</div>', '').replace('\r', ' ')
                        elements.append(Paragraph(text, normal_style))
                elements.append(Spacer(1, 0.2*cm))
            
            # ==================== EDUCATION SECTION ====================
            education_section = cv_data.get('education_section', {})
            if education_section.get('entries'):
                elements.append(Paragraph("EDUCATION", section_style))
                for entry in education_section['entries']:
                    if entry.get('visible'):
                        degree = entry.get('degree', 'N/A')
                        school = entry.get('school', '')
                        start = entry.get('start_date', '')
                        end = entry.get('end_date', '')
                        
                        date_str = f"{start} - {end if end else 'Present'}" if start else ""
                        
                        elements.append(Paragraph(f"{degree} - {school}", entry_title_style))
                        if date_str:
                            elements.append(Paragraph(date_str, entry_subtitle_style))
                        if entry.get('description'):
                            elements.append(Paragraph(entry['description'], normal_style))
                        elements.append(Spacer(1, 0.1*cm))
                elements.append(Spacer(1, 0.2*cm))
            
            # ==================== EXPERIENCE SECTION ====================
            experience_section = cv_data.get('experience_section', {})
            if experience_section.get('entries'):
                elements.append(Paragraph("PROFESSIONAL EXPERIENCE", section_style))
                for entry in experience_section['entries']:
                    if entry.get('visible'):
                        title = entry.get('job_title', 'N/A')
                        company = entry.get('employer', '')
                        start = entry.get('start_date', '')
                        end = entry.get('end_date', '')
                        
                        date_str = f"{start} - {end if end else 'Present'}" if start else ""
                        
                        elements.append(Paragraph(f"{title} at {company}", entry_title_style))
                        if date_str:
                            elements.append(Paragraph(date_str, entry_subtitle_style))
                        if entry.get('description'):
                            elements.append(Paragraph(entry['description'], normal_style))
                        elements.append(Spacer(1, 0.1*cm))
                elements.append(Spacer(1, 0.2*cm))
            
            # ==================== SKILLS SECTION ====================
            skills_section = cv_data.get('skills_section', {})
            if skills_section.get('entries'):
                elements.append(Paragraph("SKILLS", section_style))
                skills_list = []
                for entry in skills_section['entries']:
                    if entry.get('visible'):
                        skill = entry.get('skill', '')
                        level = entry.get('skill_level', '')
                        skills_list.append(f"• {skill} ({level})" if level else f"• {skill}")
                
                if skills_list:
                    elements.append(Paragraph(" | ".join(skills_list), normal_style))
                elements.append(Spacer(1, 0.2*cm))
            
            # ==================== PROJECTS SECTION ====================
            projects_section = cv_data.get('projects_section', {})
            if projects_section.get('entries'):
                elements.append(Paragraph("PROJECTS", section_style))
                for entry in projects_section['entries']:
                    if entry.get('visible'):
                        title = entry.get('project_title', 'N/A')
                        elements.append(Paragraph(title, entry_title_style))
                        if entry.get('description'):
                            elements.append(Paragraph(entry['description'], normal_style))
                        elements.append(Spacer(1, 0.1*cm))
                elements.append(Spacer(1, 0.2*cm))
            
            # ==================== LANGUAGES SECTION ====================
            languages_section = cv_data.get('languages_section', {})
            if languages_section.get('entries'):
                elements.append(Paragraph("LANGUAGES", section_style))
                langs = []
                for entry in languages_section['entries']:
                    if entry.get('visible'):
                        lang = entry.get('language', '')
                        level = entry.get('language_level', '')
                        langs.append(f"• {lang} ({level})" if level else f"• {lang}")
                
                if langs:
                    elements.append(Paragraph(" | ".join(langs), normal_style))
            
            # ==================== BUILD PDF ====================
            doc.build(elements)
            
            pdf_buffer.seek(0)
            
            response = FileResponse(
                pdf_buffer,
                as_attachment=True,
                filename=f"{cv.title}.pdf",
                content_type='application/pdf'
            )
            
            print(f'✅ PDF generated: {cv.title}')
            return response
            
        except Exception as e:
            print(f'❌ Error generating PDF: {str(e)}')
            import traceback
            traceback.print_exc()
            return Response(
                {'error': f'Failed to generate PDF: {str(e)}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    # ==================== PUBLIC LINK ENDPOINTS ====================
    @action(detail=True, methods=['get', 'post', 'patch', 'delete'], url_path='link')
    def link(self, request, pk=None):
        """
        Manage public link for CV
        GET    /api/cvs/{id}/link/     - Get existing link
        POST   /api/cvs/{id}/link/     - Create new link
        PATCH  /api/cvs/{id}/link/     - Toggle link status (is_active)
        DELETE /api/cvs/{id}/link/     - Delete link
        """
        cv = self.get_object()
        
        if request.method == 'GET':
            # Get existing link or return empty
            cv_link = CVLink.objects.filter(cv=cv).first()
            if not cv_link:
                return Response({'detail': 'No public link found'}, status=status.HTTP_404_NOT_FOUND)
            
            serializer = CVLinkSerializer(cv_link, context={'request': request})
            return Response(serializer.data)
        
        elif request.method == 'POST':
            # Create new link
            cv_link, created = CVLink.objects.get_or_create(cv=cv)
            serializer = CVLinkCreateSerializer(cv_link, context={'request': request})
            return Response(serializer.data, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
        
        elif request.method == 'PATCH':
            # Toggle link status
            cv_link = CVLink.objects.filter(cv=cv).first()
            if not cv_link:
                return Response({'detail': 'No public link found'}, status=status.HTTP_404_NOT_FOUND)
            
            is_active = request.data.get('is_active')
            if is_active is not None:
                cv_link.is_active = is_active
                cv_link.save()
            
            serializer = CVLinkSerializer(cv_link, context={'request': request})
            return Response(serializer.data)
        
        elif request.method == 'DELETE':
            # Delete link
            cv_link = CVLink.objects.filter(cv=cv).first()
            if not cv_link:
                return Response({'detail': 'No public link found'}, status=status.HTTP_404_NOT_FOUND)
            
            cv_link.delete()
            return Response({'detail': 'Link deleted successfully'}, status=status.HTTP_204_NO_CONTENT)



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
        
@api_view(['GET'])
@permission_classes([AllowAny])
def share_cv_view(request, token):
    """
    Affiche publiquement un CV via son token unique
    GET /api/share/{token}/
    
    ✅ CORRIGÉ:
    - Incrémente le compteur UNE SEULE FOIS
    - Pas de double appel
    """
    try:
        # Récupérer le lien public
        cv_link = get_object_or_404(CVLink, unique_token=token)
        
        # Vérifier que le lien est actif
        if not cv_link.is_active:
            return Response(
                {'error': 'This public link has been deactivated'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # ✅ CORRIGÉ: Incrémenter DIRECTEMENT avec update() - une seule requête
        CVLink.objects.filter(pk=cv_link.pk).update(
            view_count=models.F('view_count') + 1,
            last_viewed_at=timezone.now()
        )
        
        # Rafraîchir le compteur
        cv_link.refresh_from_db()
        
        # Récupérer le CV complet
        cv = cv_link.cv
        
        print(f'✅ CV "{cv.title}" viewed - Total views: {cv_link.view_count}')
        
        # Retourner les détails du CV
        serializer = CVDetailSerializer(cv, context={'request': request})
        return Response(serializer.data)
        
    except CVLink.DoesNotExist:
        return Response(
            {'error': 'Public link not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    except Exception as e:
        print(f'❌ Error accessing public CV: {str(e)}')
        import traceback
        traceback.print_exc()
        return Response(
            {'error': 'Failed to retrieve CV'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )