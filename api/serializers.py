# api/serializers.py - CORRECTED VERSION
from rest_framework import serializers
from django.utils.timesince import timesince
from django.contrib.auth.models import User
from .models import (
    CV, PersonalInfo, ProfileSection, ProfileEntry,
    EducationSection, EducationEntry, ExperienceSection, ExperienceEntry,
    SkillsSection, SkillEntry, ProjectsSection, ProjectEntry,
    CertificatesSection, CertificateEntry, InterestsSection, InterestEntry,
    LanguagesSection, LanguageEntry
)

from rest_framework import serializers
from .models import CVLink


# ==================== AUTH SERIALIZERS ====================
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    email = serializers.EmailField(required=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Ce nom d'utilisateur est déjà utilisé.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Un utilisateur avec cet email existe déjà.")
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user


class UserSerializer(serializers.ModelSerializer):
    """Serializer for user info"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email']
        read_only_fields = ['id']


# ==================== ENTRY SERIALIZERS ====================
class ProfileEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfileEntry
        fields = ['id', 'text', 'visible', 'order', 'created_at']
        read_only_fields = ['id', 'created_at']


class EducationEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = EducationEntry
        fields = [
            'id', 'degree', 'school', 'school_url', 'start_date', 'end_date',
            'is_current', 'description', 'visible', 'order'
        ]
        read_only_fields = ['id']


class ExperienceEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ExperienceEntry
        fields = [
            'id', 'job_title', 'employer', 'employer_url', 'start_date', 'end_date',
            'is_current', 'location', 'description', 'visible', 'order'
        ]
        read_only_fields = ['id']
        extra_kwargs = {
            'job_title': {'required': False, 'allow_blank': True, 'default': 'Job Title'},
            'employer': {'required': False, 'allow_blank': True, 'default': 'Company Name'},
        }
    
    def validate_job_title(self, value):
        if not value or value.strip() == '':
            return 'Job Title'
        return value
    
    def validate_employer(self, value):
        if not value or value.strip() == '':
            return 'Company Name'
        return value


class SkillEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillEntry
        fields = ['id', 'skill', 'information', 'skill_level', 'visible', 'order']
        read_only_fields = ['id']
        extra_kwargs = {
            'skill': {'required': False, 'allow_blank': True, 'default': 'Skill Name'},
        }
    
    def validate_skill(self, value):
        if not value or value.strip() == '':
            return 'Skill Name'
        return value


class ProjectEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectEntry
        fields = [
            'id', 'project_title', 'project_url', 'subtitle', 'start_date', 'end_date',
            'is_ongoing', 'description', 'visible', 'order'
        ]
        read_only_fields = ['id']
        extra_kwargs = {
            'project_title': {'required': False, 'allow_blank': True, 'default': 'Project Title'},
        }
    
    def validate_project_title(self, value):
        if not value or value.strip() == '':
            return 'Project Title'
        return value


class CertificateEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = CertificateEntry
        fields = ['id', 'certificate', 'certificate_url', 'additional_info', 'visible', 'order']
        read_only_fields = ['id']
        extra_kwargs = {
            'certificate': {'required': False, 'allow_blank': True, 'default': 'Certificate Name'},
        }
    
    def validate_certificate(self, value):
        if not value or value.strip() == '':
            return 'Certificate Name'
        return value


class InterestEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = InterestEntry
        fields = ['id', 'interest', 'interest_url', 'additional_info', 'visible', 'order']
        read_only_fields = ['id']
        extra_kwargs = {
            'interest': {'required': False, 'allow_blank': True, 'default': 'Interest Name'},
        }
    
    def validate_interest(self, value):
        if not value or value.strip() == '':
            return 'Interest Name'
        return value


class LanguageEntrySerializer(serializers.ModelSerializer):
    language_level_display = serializers.CharField(source='get_language_level_display', read_only=True)
    
    class Meta:
        model = LanguageEntry
        fields = ['id', 'language', 'additional_info', 'language_level', 'language_level_display', 'visible', 'order']
        read_only_fields = ['id', 'language_level_display']
        extra_kwargs = {
            'language': {'required': False, 'allow_blank': True, 'default': 'Language Name'},
        }
    
    def validate_language(self, value):
        if not value or value.strip() == '':
            return 'Language Name'
        return value


# ==================== SECTION SERIALIZERS ====================
class ProfileSectionSerializer(serializers.ModelSerializer):
    entries = ProfileEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = ProfileSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    # ✅ FIX: Allow heading to be updated
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class EducationSectionSerializer(serializers.ModelSerializer):
    entries = EducationEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = EducationSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class ExperienceSectionSerializer(serializers.ModelSerializer):
    entries = ExperienceEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = ExperienceSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class SkillsSectionSerializer(serializers.ModelSerializer):
    entries = SkillEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = SkillsSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class ProjectsSectionSerializer(serializers.ModelSerializer):
    entries = ProjectEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = ProjectsSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class CertificatesSectionSerializer(serializers.ModelSerializer):
    entries = CertificateEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = CertificatesSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class InterestsSectionSerializer(serializers.ModelSerializer):
    entries = InterestEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = InterestsSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


class LanguagesSectionSerializer(serializers.ModelSerializer):
    entries = LanguageEntrySerializer(many=True, read_only=True)
    
    class Meta:
        model = LanguagesSection
        fields = ['id', 'heading', 'order', 'entries', 'entries_order']
        read_only_fields = ['id']
    
    def update(self, instance, validated_data):
        instance.heading = validated_data.get('heading', instance.heading)
        instance.order = validated_data.get('order', instance.order)
        instance.entries_order = validated_data.get('entries_order', instance.entries_order)
        instance.save()
        return instance


# ==================== PERSONAL INFO SERIALIZER ====================
class PersonalInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = PersonalInfo
        fields = [
            'id', 'full_name', 'professional_title', 'phone', 'email', 'location', 'photo',
            'linkedin', 'linkedin_url', 'website', 'website_url', 'github', 'github_url',
            'nationality', 'date_of_birth', 'disability', 'driving_license', 'fields_order'
        ]
        read_only_fields = ['id']


# ==================== CV SERIALIZERS ====================
class CVListSerializer(serializers.ModelSerializer):
    """Serializer for CV list (Home page)"""
    last_edited = serializers.SerializerMethodField()
    template_display = serializers.CharField(source='get_template_display', read_only=True)
    
    class Meta:
        model = CV
        fields = ['id', 'title', 'template', 'template_display', 'created_at', 'updated_at', 'last_edited', 'is_active','customize_settings'  ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'last_edited', 'template_display']
    
    def get_last_edited(self, obj):
        return f"{timesince(obj.updated_at)} ago"


class CVCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating a new CV"""
    class Meta:
        model = CV
        fields = ['title', 'template']
    
    def validate_template(self, value):
        valid_templates = [choice[0] for choice in CV.TEMPLATE_CHOICES]
        if value not in valid_templates:
            raise serializers.ValidationError(f"Invalid template. Choose from: {', '.join(valid_templates)}")
        return value
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        
        if not validated_data.get('title'):
            user_cvs_count = CV.objects.filter(user=validated_data['user']).count()
            validated_data['title'] = f"Resume {user_cvs_count + 1}"
        
        cv = CV.objects.create(**validated_data)
        
        # Create all sections automatically
        PersonalInfo.objects.create(cv=cv)
        ProfileSection.objects.create(cv=cv)
        EducationSection.objects.create(cv=cv)
        ExperienceSection.objects.create(cv=cv)
        SkillsSection.objects.create(cv=cv)
        ProjectsSection.objects.create(cv=cv)
        CertificatesSection.objects.create(cv=cv)
        InterestsSection.objects.create(cv=cv)
        LanguagesSection.objects.create(cv=cv)
        
        return cv
    
    def to_representation(self, instance):
        return CVListSerializer(instance, context=self.context).data


class CVDetailSerializer(serializers.ModelSerializer):
    """Serializer for full CV details"""
    personal_info = PersonalInfoSerializer(read_only=True)
    profile_section = ProfileSectionSerializer(read_only=True)
    education_section = EducationSectionSerializer(read_only=True)
    experience_section = ExperienceSectionSerializer(read_only=True)
    skills_section = SkillsSectionSerializer(read_only=True)
    projects_section = ProjectsSectionSerializer(read_only=True)
    certificates_section = CertificatesSectionSerializer(read_only=True)
    interests_section = InterestsSectionSerializer(read_only=True)
    languages_section = LanguagesSectionSerializer(read_only=True)
    template_display = serializers.CharField(source='get_template_display', read_only=True)
    last_edited = serializers.SerializerMethodField()
    
    class Meta:
        model = CV
        fields = [
            'id', 'title', 'template', 'template_display', 'created_at', 'updated_at', 
            'last_edited', 'is_active',
            'personal_info', 'profile_section', 'education_section',
            'experience_section', 'skills_section', 'projects_section',
            'certificates_section', 'interests_section', 'languages_section','customize_settings' 
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'last_edited', 'template_display']
    
    def get_last_edited(self, obj):
        return f"{timesince(obj.updated_at)} ago"


class CVUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating CV basic info"""
    class Meta:
        model = CV
        fields = ['title', 'template', 'is_active', 'customize_settings']  # ✅ AJOUTER ICI
    
    def validate_template(self, value):
        valid_templates = [choice[0] for choice in CV.TEMPLATE_CHOICES]
        if value not in valid_templates:
            raise serializers.ValidationError(f"Invalid template. Choose from: {', '.join(valid_templates)}")
        return value
    
    def validate_customize_settings(self, value):
        """Validate customize_settings structure"""
        if not isinstance(value, dict):
            raise serializers.ValidationError("customize_settings must be a dictionary")
        # Si on veut valider la structure, on peut le faire ici
        return value




# ==================== CV LINK SERIALIZERS ====================

class CVLinkSerializer(serializers.ModelSerializer):
    """Serializer pour les liens publics des CVs"""
    public_url = serializers.SerializerMethodField()
    full_public_url = serializers.SerializerMethodField()
    
    class Meta:
        model = CVLink
        fields = [
            'id',
            'unique_token',
            'public_url',
            'full_public_url',
            'is_active',
            'view_count',
            'last_viewed_at',
            'created_at',
            'updated_at'
        ]
        read_only_fields = [
            'id',
            'unique_token',
            'public_url',
            'full_public_url',
            'view_count',
            'last_viewed_at',
            'created_at',
            'updated_at'
        ]
    
    def get_public_url(self, obj):
        """Retourne l'URL relative du CV public"""
        return f"/share/{obj.unique_token}"
    
    def get_full_public_url(self, obj):
        """Retourne l'URL complète du CV public"""
        request = self.context.get('request')
        if request:
            domain = request.build_absolute_uri('/').rstrip('/')
            return f"{domain}/share/{obj.unique_token}"
        return f"https://yourdomain.com/share/{obj.unique_token}"


class CVLinkCreateSerializer(serializers.ModelSerializer):
    """Serializer pour créer un lien public"""
    public_url = serializers.SerializerMethodField()
    full_public_url = serializers.SerializerMethodField()
    
    class Meta:
        model = CVLink
        fields = [
            'id',
            'unique_token',
            'public_url',
            'full_public_url',
            'is_active',
            'created_at'
        ]
        read_only_fields = [
            'id',
            'unique_token',
            'public_url',
            'full_public_url',
            'created_at'
        ]
    
    def get_public_url(self, obj):
        return f"/share/{obj.unique_token}"
    
    def get_full_public_url(self, obj):
        request = self.context.get('request')
        if request:
            domain = request.build_absolute_uri('/').rstrip('/')
            return f"{domain}/share/{obj.unique_token}"
        return f"https://yourdomain.com/share/{obj.unique_token}"    