import React from 'react';
import './BotanicalTemplate.css';

const BotanicalTemplate = ({ 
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
    return d.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  return (
    <div className="botanical-cv-wrapper">
      <div className="botanical-cv-container">
        {/* Header Section */}
        <div className="botanical-header">
          {personalData?.photo && (
            <img 
              src={personalData.photo} 
              alt="Profile" 
              className="botanical-photo"
            />
          )}

          <div className="botanical-header-info">
            <h1 className="botanical-name">{personalData?.fullName || 'Nom Prénom'}</h1>
            <p className="botanical-title">{personalData?.professionalTitle || 'Titre Professionnel'}</p>
            
            <div className="botanical-contact">
              {personalData?.email && (
                <div className="botanical-contact-item">
                  <span className="botanical-contact-icon">✉</span>
                  {personalData.email}
                </div>
              )}
              {personalData?.location && (
                <div className="botanical-contact-item">
                  <span className="botanical-contact-icon">📍</span>
                  {personalData.location}
                </div>
              )}
              {personalData?.phone && (
                <div className="botanical-contact-item">
                  <span className="botanical-contact-icon">📞</span>
                  {personalData.phone}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Section */}
        {profileData?.entries?.length > 0 && (
          <div className="botanical-section">
            <div className="botanical-section-header">
              <h2 className="botanical-section-title">
                <span className="botanical-icon">👤</span>
                {profileData.heading || 'Profile'}
              </h2>
            </div>
            <div className="botanical-section-content">
              {profileData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <p key={entry.id || index} className="botanical-text">
                    {entry.text}
                  </p>
                ))}
            </div>
          </div>
        )}

        {/* Professional Experience Section */}
        {experienceData?.entries?.length > 0 && (
          <div className="botanical-section">
            <div className="botanical-section-header">
              <h2 className="botanical-section-title">
                <span className="botanical-icon">💼</span>
                {experienceData.heading || 'Expérience Professionnelle'}
              </h2>
            </div>
            <div className="botanical-section-content">
              {experienceData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div key={entry.id || index} className="botanical-experience-item">
                    <div className="botanical-experience-header">
                      <h3 className="botanical-position">{entry.job_title}</h3>
                      <span className="botanical-date">
                        {formatDate(entry.start_date)} – {entry.is_current ? 'présent' : formatDate(entry.end_date)}
                      </span>
                    </div>
                    <p className="botanical-company">{entry.employer}</p>
                    {entry.location && (
                      <p className="botanical-location">{entry.location}</p>
                    )}
                    {entry.description && (
                      <div className="botanical-description">
                        {entry.description.split('\n').map((line, i) => (
                          line.trim() && <p key={i}>{line}</p>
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
          <div className="botanical-section">
            <div className="botanical-section-header">
              <h2 className="botanical-section-title">
                <span className="botanical-icon">🎓</span>
                {educationData.heading || 'Éducation'}
              </h2>
            </div>
            <div className="botanical-section-content">
              {educationData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div key={entry.id || index} className="botanical-education-item">
                    <div className="botanical-education-header">
                      <h3 className="botanical-degree">{entry.degree}</h3>
                      <span className="botanical-date">
                        {formatDate(entry.start_date)} – {entry.is_current ? 'présent' : formatDate(entry.end_date)}
                      </span>
                    </div>
                    <p className="botanical-institution">{entry.school}</p>
                    {entry.description && (
                      <div className="botanical-description">
                        <p>{entry.description}</p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Two Column Section: Languages & Skills */}
        <div className="botanical-two-columns">
          {/* Languages */}
          {languagesData?.entries?.length > 0 && (
            <div className="botanical-column">
              <div className="botanical-section-header">
                <h2 className="botanical-section-title">
                  <span className="botanical-icon">🌍</span>
                  {languagesData.heading || 'Langues'}
                </h2>
              </div>
              <div className="botanical-section-content">
                {languagesData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <div key={entry.id || index} className="botanical-language-item">
                      <strong>{entry.language}</strong>
                      {entry.language_level && (
                        <span className="botanical-proficiency">
                          ({entry.language_level})
                        </span>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skillsData?.entries?.length > 0 && (
            <div className="botanical-column">
              <div className="botanical-section-header">
                <h2 className="botanical-section-title">
                  <span className="botanical-icon">🧠</span>
                  {skillsData.heading || 'Compétences'}
                </h2>
              </div>
              <div className="botanical-section-content">
                <div className="botanical-skills">
                  {skillsData.entries
                    .filter(entry => entry.visible)
                    .map((entry, index) => (
                      <span key={entry.id || index}>
                        {entry.skill}
                        {index < skillsData.entries.filter(e => e.visible).length - 1 && ' • '}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Certificates Section */}
        {certificatesData?.entries?.length > 0 && (
          <div className="botanical-section">
            <div className="botanical-section-header">
              <h2 className="botanical-section-title">
                <span className="botanical-icon">🏆</span>
                {certificatesData.heading || 'Certifications'}
              </h2>
            </div>
            <div className="botanical-section-content">
              <div className="botanical-certificates">
                {certificatesData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <span key={entry.id || index}>
                      {entry.certificate}
                      {index < certificatesData.entries.filter(e => e.visible).length - 1 && ' • '}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Projects Section */}
        {projectsData?.entries?.length > 0 && (
          <div className="botanical-section">
            <div className="botanical-section-header">
              <h2 className="botanical-section-title">
                <span className="botanical-icon">📁</span>
                {projectsData.heading || 'Projets'}
              </h2>
            </div>
            <div className="botanical-section-content">
              {projectsData.entries
                .filter(entry => entry.visible)
                .map((entry, index) => (
                  <div key={entry.id || index} className="botanical-project-item">
                    <div className="botanical-project-header">
                      <h3 className="botanical-project-name">{entry.project_title}</h3>
                      {(entry.start_date || entry.end_date) && (
                        <span className="botanical-date">
                          {formatDate(entry.start_date)} – {entry.is_ongoing ? 'En cours' : formatDate(entry.end_date)}
                        </span>
                      )}
                    </div>
                    {entry.subtitle && (
                      <p className="botanical-subtitle">{entry.subtitle}</p>
                    )}
                    {entry.description && (
                      <div className="botanical-description">
                        <p>{entry.description}</p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Interests Section */}
        {interestsData?.entries?.length > 0 && (
          <div className="botanical-section">
            <div className="botanical-section-header">
              <h2 className="botanical-section-title">
                <span className="botanical-icon">🎯</span>
                {interestsData.heading || 'Centres d\'intérêt'}
              </h2>
            </div>
            <div className="botanical-section-content">
              <div className="botanical-interests">
                {interestsData.entries
                  .filter(entry => entry.visible)
                  .map((entry, index) => (
                    <span key={entry.id || index}>
                      {entry.interest}
                      {index < interestsData.entries.filter(e => e.visible).length - 1 && ' • '}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BotanicalTemplate;