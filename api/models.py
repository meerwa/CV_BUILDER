# api/models.py
from django.db import models
from django.contrib.auth.models import User
import uuid
from django.db import models
from django.utils import timezone


class CV(models.Model):
    """Main CV model - one user can have multiple CVs"""
    
    # Template choices - ADD POWDER BLUSH HERE
    TEMPLATE_CHOICES = [
        ('atlantic-blue', 'Atlantic Blue'),
        ('powder-blush', 'Powder Blush'),  
        ('cyan-gray', 'Cyan Gray'),
        ('classic', 'Classic'),
        ('cobalt-edge', 'Cobalt Edge'),
        ('flower', 'Flower'),
        ('executive', 'Executive'),
        ('modern', 'Modern'),
        ('minimalist', 'Minimalist'),
        ('creative', 'Creative'),
        ('professional', 'Professional'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cvs')
    title = models.CharField(max_length=200, default='Resume 1')
    template = models.CharField(
        max_length=50, 
        choices=TEMPLATE_CHOICES, 
        default='atlantic-blue',
        help_text='Selected CV template'
    )
    
    customize_settings = models.JSONField(
        default=dict,
        blank=True,
        help_text='CV customization settings (typography, colors, layout)',
        null=False
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['-updated_at']
        verbose_name = 'CV'
        verbose_name_plural = 'CVs'
        
    def __str__(self):
        return f"{self.user.username} - {self.title}"

    @staticmethod
    def get_default_customize_settings():
        """Return default customize settings"""
        return {
            "typography": {
                "body_font": "source-sans-pro",
                "heading_font": "source-sans-pro",
                "body_size": 11,
                "heading_size": 16,
                "line_height": 1.5
            },
            "colors": {
                "primary": "#1e3a5f",
                "secondary": "#ffffff",
                "text": "#333333",
                "accent": "#ff69b4"
            },
            "layout": {
                "columns": "two",
                "sidebar_width": "35"
            }
        }
    
    def save(self, *args, **kwargs):
        """Ensure customize_settings has default values if empty"""
        if not self.customize_settings:
            self.customize_settings = self.get_default_customize_settings()
        super().save(*args, **kwargs)
        
class PersonalInfo(models.Model):
    """Personal information section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='personal_info')
    
    # Basic info
    full_name = models.CharField(max_length=200, blank=True)
    professional_title = models.CharField(max_length=200, blank=True)
    phone = models.CharField(max_length=50, blank=True)
    email = models.EmailField(blank=True)
    location = models.CharField(max_length=200, blank=True)
    photo = models.ImageField(upload_to='cv_photos/', blank=True, null=True)
    
    # Social links
    linkedin = models.CharField(max_length=200, blank=True)
    linkedin_url = models.URLField(blank=True)
    website = models.CharField(max_length=200, blank=True)
    website_url = models.URLField(blank=True)
    github = models.CharField(max_length=200, blank=True)
    github_url = models.URLField(blank=True)
    
    # Additional details
    nationality = models.CharField(max_length=200, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    disability = models.CharField(max_length=200, blank=True)
    driving_license = models.CharField(max_length=200, blank=True)
    
    # Field ordering
    fields_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Personal Information'
        verbose_name_plural = 'Personal Information'
    
    def __str__(self):
        return f"Personal Info - {self.cv.title}"


class ProfileSection(models.Model):
    """Profile/Summary section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='profile_section')
    heading = models.CharField(max_length=100, default='Profile')
    order = models.IntegerField(default=0)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Profile Section'
    
    def __str__(self):
        return f"Profile - {self.cv.title}"


class ProfileEntry(models.Model):
    """Individual profile entries with rich text"""
    section = models.ForeignKey(ProfileSection, on_delete=models.CASCADE, related_name='entries')
    text = models.TextField(blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Profile Entry'
        verbose_name_plural = 'Profile Entries'
        
    def __str__(self):
        preview = self.text[:50] if self.text else 'Empty entry'
        return f"Entry {self.order} - {preview}"


class EducationSection(models.Model):
    """Education section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='education_section')
    heading = models.CharField(max_length=100, default='Education')
    order = models.IntegerField(default=1)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Education Section'
    
    def __str__(self):
        return f"Education - {self.cv.title}"


class EducationEntry(models.Model):
    """Individual education entries"""
    section = models.ForeignKey(EducationSection, on_delete=models.CASCADE, related_name='entries')
    degree = models.CharField(max_length=200, blank=True)
    school = models.CharField(max_length=200, blank=True)
    school_url = models.URLField(blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_current = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['-start_date', 'order']
        verbose_name = 'Education Entry'
        verbose_name_plural = 'Education Entries'
        
    def __str__(self):
        return f"{self.degree} - {self.school}"


class ExperienceSection(models.Model):
    """Professional experience section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='experience_section')
    heading = models.CharField(max_length=100, default='Professional Experience')
    order = models.IntegerField(default=2)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Experience Section'
    
    def __str__(self):
        return f"Experience - {self.cv.title}"


class ExperienceEntry(models.Model):
    """Individual work experience entries"""
    section = models.ForeignKey(ExperienceSection, on_delete=models.CASCADE, related_name='entries')
    job_title = models.CharField(max_length=200)
    employer = models.CharField(max_length=200)
    employer_url = models.URLField(blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_current = models.BooleanField(default=False)
    location = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['-start_date', 'order']
        verbose_name = 'Experience Entry'
        verbose_name_plural = 'Experience Entries'
        
    def __str__(self):
        return f"{self.job_title} at {self.employer}"


class SkillsSection(models.Model):
    """Skills section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='skills_section')
    heading = models.CharField(max_length=100, default='Skills')
    order = models.IntegerField(default=3)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Skills Section'
    
    def __str__(self):
        return f"Skills - {self.cv.title}"


class SkillEntry(models.Model):
    """Individual skill entries"""
    SKILL_LEVELS = [
        ('beginner', 'Beginner'),
        ('amateur', 'Amateur'),
        ('competent', 'Competent'),
        ('proficient', 'Proficient'),
        ('expert', 'Expert'),
    ]
    
    section = models.ForeignKey(SkillsSection, on_delete=models.CASCADE, related_name='entries')
    skill = models.CharField(max_length=200)
    information = models.TextField(blank=True)
    skill_level = models.CharField(max_length=20, choices=SKILL_LEVELS, blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Skill Entry'
        verbose_name_plural = 'Skill Entries'
        
    def __str__(self):
        return self.skill


class ProjectsSection(models.Model):
    """Projects section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='projects_section')
    heading = models.CharField(max_length=100, default='Projects')
    order = models.IntegerField(default=4)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Projects Section'
    
    def __str__(self):
        return f"Projects - {self.cv.title}"


class ProjectEntry(models.Model):
    """Individual project entries"""
    section = models.ForeignKey(ProjectsSection, on_delete=models.CASCADE, related_name='entries')
    project_title = models.CharField(max_length=200)
    project_url = models.URLField(blank=True)
    subtitle = models.CharField(max_length=200, blank=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_ongoing = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['-start_date', 'order']
        verbose_name = 'Project Entry'
        verbose_name_plural = 'Project Entries'
        
    def __str__(self):
        return self.project_title


class CertificatesSection(models.Model):
    """Certificates section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='certificates_section')
    heading = models.CharField(max_length=100, default='Certificates')
    order = models.IntegerField(default=5)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Certificates Section'
    
    def __str__(self):
        return f"Certificates - {self.cv.title}"


class CertificateEntry(models.Model):
    """Individual certificate entries"""
    section = models.ForeignKey(CertificatesSection, on_delete=models.CASCADE, related_name='entries')
    certificate = models.CharField(max_length=200)
    certificate_url = models.URLField(blank=True)
    additional_info = models.TextField(blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Certificate Entry'
        verbose_name_plural = 'Certificate Entries'
        
    def __str__(self):
        return self.certificate


class InterestsSection(models.Model):
    """Interests section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='interests_section')
    heading = models.CharField(max_length=100, default='Interests')
    order = models.IntegerField(default=6)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Interests Section'
    
    def __str__(self):
        return f"Interests - {self.cv.title}"


class InterestEntry(models.Model):
    """Individual interest entries"""
    section = models.ForeignKey(InterestsSection, on_delete=models.CASCADE, related_name='entries')
    interest = models.CharField(max_length=200)
    interest_url = models.URLField(blank=True)
    additional_info = models.TextField(blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Interest Entry'
        verbose_name_plural = 'Interest Entries'
        
    def __str__(self):
        return self.interest


class LanguagesSection(models.Model):
    """Languages section"""
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='languages_section')
    heading = models.CharField(max_length=100, default='Languages')
    order = models.IntegerField(default=7)
    entries_order = models.JSONField(default=list, blank=True)
    
    class Meta:
        verbose_name = 'Languages Section'
    
    def __str__(self):
        return f"Languages - {self.cv.title}"


class LanguageEntry(models.Model):
    """Individual language entries"""
    LANGUAGE_LEVELS = [
        ('basic', 'Basic'),
        ('conversational', 'Conversational'),
        ('proficient', 'Proficient'),
        ('fluent', 'Fluent'),
        ('native', 'Native/Bilingual'),
    ]
    
    section = models.ForeignKey(LanguagesSection, on_delete=models.CASCADE, related_name='entries')
    language = models.CharField(max_length=100)
    additional_info = models.TextField(blank=True)
    language_level = models.CharField(max_length=20, choices=LANGUAGE_LEVELS, blank=True)
    visible = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Language Entry'
        verbose_name_plural = 'Language Entries'
        
    def __str__(self):
        return f"{self.language} - {self.get_language_level_display()}"
# Ajouter ceci à la fin de ton api/models.py (APRÈS le modèle LanguageEntry)



class CVLink(models.Model):
    """
    Model pour stocker les liens publics des CVs
    Permet de générer un URL unique et partageable pour chaque CV
    """
    
    # Relation avec CV
    cv = models.OneToOneField(CV, on_delete=models.CASCADE, related_name='public_link')
    
    # Identification unique du lien
    unique_token = models.CharField(
        max_length=36,
        unique=True,
        default=uuid.uuid4,
        editable=False,
        help_text="Token unique généré automatiquement pour le lien public"
    )
    
    # Statut du lien
    is_active = models.BooleanField(
        default=True,
        help_text="Si False, le lien ne sera pas accessible"
    )
    
    # Informations de création
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Statistiques (optionnel - pour le futur)
    view_count = models.IntegerField(
        default=0,
        help_text="Nombre de fois que le lien a été consulté"
    )
    last_viewed_at = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Dernière fois que le lien a été consulté"
    )
    
    class Meta:
        verbose_name = 'CV Link'
        verbose_name_plural = 'CV Links'
        indexes = [
            models.Index(fields=['unique_token']),
            models.Index(fields=['cv', 'is_active']),
        ]
    
    def __str__(self):
        return f"Public link for {self.cv.title}"
    
    @property
    def public_url(self):
        """Retourne l'URL publique du CV"""
        # Cette URL sera utilisée par le frontend
        return f"/share/{self.unique_token}"
    
    def increment_view_count(self):
        """Incrémente le nombre de vues"""
        self.view_count += 1
        self.last_viewed_at = timezone.now()
        self.save(update_fields=['view_count', 'last_viewed_at'])    