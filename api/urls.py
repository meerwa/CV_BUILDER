# api/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_nested import routers
from .views import (
    # Auth views
    RegisterView, LoginView, GoogleLoginView, UserView, share_cv_view, share_cv_download_view,

    # CV ViewSet
    CVViewSet,
    # Entry ViewSets
    ProfileEntryViewSet, EducationEntryViewSet,
    ExperienceEntryViewSet, SkillEntryViewSet, ProjectEntryViewSet,
    CertificateEntryViewSet, InterestEntryViewSet, LanguageEntryViewSet,
)

# ==================== ROUTERS ====================
# Main router for CVs
router = DefaultRouter()
router.register(r'cvs', CVViewSet, basename='cv')

# Nested routers for CV entries
cv_router = routers.NestedDefaultRouter(router, r'cvs', lookup='cv')
cv_router.register(r'profile-entries', ProfileEntryViewSet, basename='cv-profile-entries')
cv_router.register(r'education-entries', EducationEntryViewSet, basename='cv-education-entries')
cv_router.register(r'experience-entries', ExperienceEntryViewSet, basename='cv-experience-entries')
cv_router.register(r'skill-entries', SkillEntryViewSet, basename='cv-skill-entries')
cv_router.register(r'project-entries', ProjectEntryViewSet, basename='cv-project-entries')
cv_router.register(r'certificate-entries', CertificateEntryViewSet, basename='cv-certificate-entries')
cv_router.register(r'interest-entries', InterestEntryViewSet, basename='cv-interest-entries')
cv_router.register(r'language-entries', LanguageEntryViewSet, basename='cv-language-entries')

# ==================== URL PATTERNS ====================
urlpatterns = [
    # ==================== AUTH ENDPOINTS ====================
    path('signup/', RegisterView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
    path('auth/google/', GoogleLoginView.as_view(), name='google-login'),
    path('user/', UserView.as_view(), name='user-info'),
    
    # ==================== CV ENDPOINTS (ViewSets) ====================
    # Main CV operations:
    # GET    /api/cvs/              - List all CVs
    # POST   /api/cvs/              - Create new CV
    # GET    /api/cvs/{id}/         - Get CV details
    # PUT    /api/cvs/{id}/         - Update CV
    # PATCH  /api/cvs/{id}/         - Partial update CV
    # DELETE /api/cvs/{id}/         - Delete CV
    path('', include(router.urls)),
    
    # Nested entry operations:
    # GET    /api/cvs/{cv_id}/profile-entries/           - List profile entries
    # POST   /api/cvs/{cv_id}/profile-entries/           - Create profile entry
    # GET    /api/cvs/{cv_id}/profile-entries/{id}/      - Get profile entry
    # PUT    /api/cvs/{cv_id}/profile-entries/{id}/      - Update profile entry
    # DELETE /api/cvs/{cv_id}/profile-entries/{id}/      - Delete profile entry
    # (Same pattern for all other entry types)
    path('', include(cv_router.urls)),
    
    # ==================== LEGACY ENDPOINTS (Compatibility) ====================
    # These provide alternative endpoints that match frontend expectations
    # They redirect to the main CV endpoints
    path('resumes/', CVViewSet.as_view({'get': 'list', 'post': 'create'}), name='resumes-list'),
    path('resumes/create/', CVViewSet.as_view({'post': 'create'}), name='resumes-create'),
    path('resumes/<int:pk>/', CVViewSet.as_view({'get': 'retrieve'}), name='resumes-detail'),
    path('resumes/<int:pk>/update/', CVViewSet.as_view({'put': 'update', 'patch': 'partial_update'}), name='resumes-update'),
    path('resumes/<int:pk>/delete/', CVViewSet.as_view({'delete': 'destroy'}), name='resumes-delete'),
    path('resumes/<int:pk>/download/', CVViewSet.as_view({'get': 'download'}), name='resumes-download'),
    path('share/<str:token>/', share_cv_view, name='share-cv'),
    path('share/<str:token>/download/', share_cv_download_view, name='share-cv-download'),

]

"""
==================== API DOCUMENTATION ====================

BASE URL: http://127.0.0.1:8000/api/

AUTHENTICATION:
    All endpoints except auth require JWT token in header:
    Authorization: Bearer <access_token>

AUTH ENDPOINTS:
    POST   /signup/              - Register new user
    POST   /login/               - Login user
    POST   /auth/google/         - Google OAuth login
    GET    /user/                - Get current user info

CV ENDPOINTS:
    GET    /cvs/                 - List all user's CVs
    POST   /cvs/                 - Create new CV (auto-creates all sections)
    GET    /cvs/{id}/            - Get full CV details
    PUT    /cvs/{id}/            - Update CV (title, template)
    PATCH  /cvs/{id}/            - Partial update CV
    DELETE /cvs/{id}/            - Delete CV
    GET    /cvs/{id}/download/   - Download CV as PDF

SECTION ENDPOINTS:
    GET    /cvs/{id}/personal_info/    - Get personal info
    PUT    /cvs/{id}/personal_info/    - Update personal info
    PATCH  /cvs/{id}/personal_info/    - Partial update personal info
    
    GET    /cvs/{id}/profile/          - Get profile section
    PUT    /cvs/{id}/profile/          - Update profile section
    PATCH  /cvs/{id}/profile/          - Partial update profile section
    
    GET    /cvs/{id}/education/        - Get education section
    PUT    /cvs/{id}/education/        - Update education section
    PATCH  /cvs/{id}/education/        - Partial update education section
    
    GET    /cvs/{id}/experience/       - Get experience section
    PUT    /cvs/{id}/experience/       - Update experience section
    PATCH  /cvs/{id}/experience/       - Partial update experience section

ENTRY ENDPOINTS (CRUD for each section):
    Profile Entries:
        GET    /cvs/{cv_id}/profile-entries/
        POST   /cvs/{cv_id}/profile-entries/
        GET    /cvs/{cv_id}/profile-entries/{entry_id}/
        PUT    /cvs/{cv_id}/profile-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/profile-entries/{entry_id}/
        DELETE /cvs/{cv_id}/profile-entries/{entry_id}/
    
    Education Entries:
        GET    /cvs/{cv_id}/education-entries/
        POST   /cvs/{cv_id}/education-entries/
        GET    /cvs/{cv_id}/education-entries/{entry_id}/
        PUT    /cvs/{cv_id}/education-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/education-entries/{entry_id}/
        DELETE /cvs/{cv_id}/education-entries/{entry_id}/
    
    Experience Entries:
        GET    /cvs/{cv_id}/experience-entries/
        POST   /cvs/{cv_id}/experience-entries/
        GET    /cvs/{cv_id}/experience-entries/{entry_id}/
        PUT    /cvs/{cv_id}/experience-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/experience-entries/{entry_id}/
        DELETE /cvs/{cv_id}/experience-entries/{entry_id}/
    
    Skill Entries:
        GET    /cvs/{cv_id}/skill-entries/
        POST   /cvs/{cv_id}/skill-entries/
        GET    /cvs/{cv_id}/skill-entries/{entry_id}/
        PUT    /cvs/{cv_id}/skill-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/skill-entries/{entry_id}/
        DELETE /cvs/{cv_id}/skill-entries/{entry_id}/
    
    Project Entries:
        GET    /cvs/{cv_id}/project-entries/
        POST   /cvs/{cv_id}/project-entries/
        GET    /cvs/{cv_id}/project-entries/{entry_id}/
        PUT    /cvs/{cv_id}/project-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/project-entries/{entry_id}/
        DELETE /cvs/{cv_id}/project-entries/{entry_id}/
    
    Certificate Entries:
        GET    /cvs/{cv_id}/certificate-entries/
        POST   /cvs/{cv_id}/certificate-entries/
        GET    /cvs/{cv_id}/certificate-entries/{entry_id}/
        PUT    /cvs/{cv_id}/certificate-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/certificate-entries/{entry_id}/
        DELETE /cvs/{cv_id}/certificate-entries/{entry_id}/
    
    Interest Entries:
        GET    /cvs/{cv_id}/interest-entries/
        POST   /cvs/{cv_id}/interest-entries/
        GET    /cvs/{cv_id}/interest-entries/{entry_id}/
        PUT    /cvs/{cv_id}/interest-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/interest-entries/{entry_id}/
        DELETE /cvs/{cv_id}/interest-entries/{entry_id}/
    
    Language Entries:
        GET    /cvs/{cv_id}/language-entries/
        POST   /cvs/{cv_id}/language-entries/
        GET    /cvs/{cv_id}/language-entries/{entry_id}/
        PUT    /cvs/{cv_id}/language-entries/{entry_id}/
        PATCH  /cvs/{cv_id}/language-entries/{entry_id}/
        DELETE /cvs/{cv_id}/language-entries/{entry_id}/

LEGACY ENDPOINTS (for frontend compatibility):
    GET    /resumes/              - Same as /cvs/
    POST   /resumes/create/       - Same as /cvs/
    GET    /resumes/{id}/         - Same as /cvs/{id}/
    PATCH  /resumes/{id}/update/  - Same as /cvs/{id}/
    DELETE /resumes/{id}/delete/  - Same as /cvs/{id}/
    GET    /resumes/{id}/download/ - Same as /cvs/{id}/download/

EXAMPLE REQUESTS:

1. Create CV:
    POST /api/cvs/
    {
        "title": "My Resume",
        "template": "atlantic-blue"
    }

2. Update Personal Info:
    PATCH /api/cvs/1/personal_info/
    {
        "full_name": "John Doe",
        "email": "john@example.com",
        "phone": "+1234567890"
    }

3. Create Profile Entry:
    POST /api/cvs/1/profile-entries/
    {
        "text": "Experienced software developer...",
        "visible": true,
        "order": 0
    }

4. Create Education Entry:
    POST /api/cvs/1/education-entries/
    {
        "degree": "Bachelor of Science",
        "school": "MIT",
        "start_date": "2018-09-01",
        "end_date": "2022-06-01",
        "description": "Computer Science major",
        "visible": true
    }
"""