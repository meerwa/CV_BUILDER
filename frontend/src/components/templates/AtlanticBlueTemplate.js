import React from 'react';
import { Mail, Phone, MapPin, Calendar, Globe, Linkedin, Github } from 'lucide-react';

const AtlanticBlueTemplate = ({ 
  personalData, 
  profileData, 
  educationData,
  experienceData,
  skillsData,
  projectsData,
  certificatesData,
  interestsData,
  languagesData 
}) => {
  // Helper function to format dates
  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  // Helper function to get skill level dots
  const getSkillLevelDots = (level) => {
    const levels = {
      'beginner': 1,
      'amateur': 2,
      'competent': 3,
      'proficient': 4,
      'expert': 5
    };
    const dots = levels[level] || 0;
    return Array(5).fill(0).map((_, i) => (
      <div 
        key={i} 
        className={`w-2 h-2 rounded-full ${i < dots ? 'bg-white' : 'bg-white/30'}`}
      />
    ));
  };

  // Helper function to get language level dots
  const getLanguageLevelDots = (level) => {
    const levels = {
      'basic': 1,
      'conversational': 2,
      'proficient': 3,
      'fluent': 4,
      'native': 5
    };
    const dots = levels[level] || 0;
    return Array(5).fill(0).map((_, i) => (
      <div 
        key={i} 
        className={`w-2 h-2 rounded-full ${i < dots ? 'bg-white' : 'bg-white/30'}`}
      />
    ));
  };

  return (
    <div className="w-full bg-white shadow-2xl" style={{ aspectRatio: '210/297' }}>
      <div className="w-full h-full flex">
        {/* LEFT SIDEBAR - Dark Blue */}
        <div className="w-[35%] bg-[#1e3a5f] text-white p-8 flex flex-col">
          {/* Photo */}
          <div className="mb-6">
            {personalData.photo ? (
              <img 
                src={personalData.photo} 
                alt={personalData.fullName}
                className="w-32 h-32 rounded-full object-cover border-4 border-white/20 mx-auto"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-white/10 border-4 border-white/20 mx-auto flex items-center justify-center">
                <span className="text-4xl text-white/50">👤</span>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">CONTACT</h3>
            <div className="space-y-3 text-sm">
              {personalData.email && (
                <div className="flex items-start gap-2">
                  <Mail size={14} className="mt-0.5 flex-shrink-0" />
                  <span className="break-all">{personalData.email}</span>
                </div>
              )}
              {personalData.phone && (
                <div className="flex items-start gap-2">
                  <Phone size={14} className="mt-0.5 flex-shrink-0" />
                  <span>{personalData.phone}</span>
                </div>
              )}
              {personalData.location && (
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span>{personalData.location}</span>
                </div>
              )}
              {personalData.linkedinUrl && (
                <div className="flex items-start gap-2">
                  <Linkedin size={14} className="mt-0.5 flex-shrink-0" />
                  <a href={personalData.linkedinUrl} className="break-all hover:underline">
                    {personalData.linkedin || 'LinkedIn'}
                  </a>
                </div>
              )}
              {personalData.websiteUrl && (
                <div className="flex items-start gap-2">
                  <Globe size={14} className="mt-0.5 flex-shrink-0" />
                  <a href={personalData.websiteUrl} className="break-all hover:underline">
                    {personalData.website || 'Website'}
                  </a>
                </div>
              )}
              {personalData.githubUrl && (
                <div className="flex items-start gap-2">
                  <Github size={14} className="mt-0.5 flex-shrink-0" />
                  <a href={personalData.githubUrl} className="break-all hover:underline">
                    {personalData.github || 'GitHub'}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Profile Section */}
          {profileData?.entries?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                {profileData.heading || 'PROFILE'}
              </h3>
              <div className="text-sm space-y-2">
                {profileData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <p key={entry.id || index} className="leading-relaxed">
                      {entry.text}
                    </p>
                  ))}
              </div>
            </div>
          )}

          {/* Skills Section */}
          {skillsData?.entries?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                {skillsData.heading || 'SKILLS'}
              </h3>
              <div className="space-y-3">
                {skillsData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index}>
                      <div className="text-sm font-medium mb-1">{entry.skill}</div>
                      {entry.skill_level && (
                        <div className="flex gap-1">
                          {getSkillLevelDots(entry.skill_level)}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {languagesData?.entries?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                {languagesData.heading || 'LANGUAGES'}
              </h3>
              <div className="space-y-3">
                {languagesData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index}>
                      <div className="text-sm font-medium mb-1">{entry.language}</div>
                      {entry.language_level && (
                        <div className="flex gap-1">
                          {getLanguageLevelDots(entry.language_level)}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Certificates Section */}
          {certificatesData?.entries?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                {certificatesData.heading || 'CERTIFICATES'}
              </h3>
              <div className="space-y-2 text-sm">
                {certificatesData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index}>
                      <div className="font-medium">{entry.certificate}</div>
                      {entry.additional_info && (
                        <div className="text-white/80 text-xs mt-0.5">{entry.additional_info}</div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Interests Section */}
          {interestsData?.entries?.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                {interestsData.heading || 'INTERESTS'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {interestsData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <span 
                      key={entry.id || index}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs"
                    >
                      {entry.interest}
                    </span>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT MAIN CONTENT - White */}
        <div className="w-[65%] bg-white p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {personalData.fullName || 'Your Name'}
            </h1>
            <p className="text-xl text-gray-600">
              {personalData.professionalTitle || 'Professional Title'}
            </p>
          </div>

          {/* Experience Section */}
          {experienceData?.entries?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
                {experienceData.heading || 'PROFESSIONAL EXPERIENCE'}
              </h2>
              <div className="space-y-6">
                {experienceData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index}>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{entry.job_title}</h3>
                        <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
                          {formatDate(entry.start_date)} - {entry.is_current ? 'Present' : formatDate(entry.end_date)}
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium mb-2">{entry.employer}</p>
                      {entry.location && (
                        <p className="text-sm text-gray-500 mb-2">{entry.location}</p>
                      )}
                      {entry.description && (
                        <div className="text-sm text-gray-700 leading-relaxed">
                          {entry.description.split('\n').map((line, i) => (
                            <p key={i} className="mb-1">{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {educationData?.entries?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
                {educationData.heading || 'EDUCATION'}
              </h2>
              <div className="space-y-6">
                {educationData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index}>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{entry.degree}</h3>
                        <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
                          {formatDate(entry.start_date)} - {entry.is_current ? 'Present' : formatDate(entry.end_date)}
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium mb-2">{entry.school}</p>
                      {entry.description && (
                        <p className="text-sm text-gray-700 leading-relaxed">{entry.description}</p>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Projects Section */}
          {projectsData?.entries?.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
                {projectsData.heading || 'PROJECTS'}
              </h2>
              <div className="space-y-6">
                {projectsData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index}>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{entry.project_title}</h3>
                        {(entry.start_date || entry.end_date) && (
                          <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
                            {formatDate(entry.start_date)} - {entry.is_ongoing ? 'Ongoing' : formatDate(entry.end_date)}
                          </span>
                        )}
                      </div>
                      {entry.subtitle && (
                        <p className="text-gray-700 font-medium mb-2">{entry.subtitle}</p>
                      )}
                      {entry.description && (
                        <p className="text-sm text-gray-700 leading-relaxed">{entry.description}</p>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AtlanticBlueTemplate;