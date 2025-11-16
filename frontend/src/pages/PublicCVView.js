import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, ArrowLeft, AlertCircle } from 'lucide-react';
import axios from 'axios';
import CVPreview from '../components/CVPreview';

function PublicCVView() {
  const { token } = useParams();
  const navigate = useNavigate();
  
  // ==================== STATES ====================
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);

  // ==================== EFFECTS ====================
  // ==================== EFFECTS ====================
  useEffect(() => {
    // ✅ CORRIGÉ: Flag pour éviter les appels multiples
    let isMounted = true;
    
    const fetchCV = async () => {
      if (!token) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Créer une instance axios sans les intercepteurs
        const publicApi = axios.create({
          baseURL: 'http://127.0.0.1:8000/api',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        const response = await publicApi.get(`/share/${token}/`);
        
        // ✅ Vérifier que le composant est toujours monté avant d'updater l'état
        if (isMounted) {
          console.log('✅ Public CV loaded:', response.data);
          setCvData(response.data);
        }
      } catch (err) {
        if (isMounted) {
          console.error('❌ Error loading public CV:', err);
          
          if (err.response?.status === 404) {
            setError('CV not found or link has expired');
          } else if (err.response?.status === 403) {
            setError('This public link has been deactivated');
          } else {
            setError('Failed to load CV. Please try again later.');
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    
    // ✅ Appeler la fonction
    fetchCV();
    
    // ✅ Cleanup function pour éviter les memory leaks
    return () => {
      isMounted = false;
    };
  }, [token]); // ✅ Ajouter le dependency array avec UNIQUEMENT token

  // ==================== FUNCTIONS ====================
  const loadPublicCV = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Créer une instance axios sans les intercepteurs
      const publicApi = axios.create({
        baseURL: 'http://127.0.0.1:8000/api',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      const response = await publicApi.get(`/share/${token}/`);
      console.log('✅ Public CV loaded:', response.data);
      setCvData(response.data);
    } catch (err) {
      console.error('❌ Error loading public CV:', err);
      
      if (err.response?.status === 404) {
        setError('CV not found or link has expired');
      } else if (err.response?.status === 403) {
        setError('This public link has been deactivated');
      } else {
        setError('Failed to load CV. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      setDownloading(true);
      
      // Créer une instance axios sans les intercepteurs
      const publicApi = axios.create({
        baseURL: 'http://127.0.0.1:8000/api',
      });
      
      const blob = await publicApi.get(`/cvs/${cvData.id}/download/`, {
        responseType: 'blob',
      }).then(res => res.data);
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${cvData.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      console.log('✅ CV downloaded');
    } catch (err) {
      console.error('❌ Error downloading CV:', err);
      alert('Failed to download CV');
    } finally {
      setDownloading(false);
    }
  };

  // ==================== LOADING STATE ====================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading CV...</p>
        </div>
      </div>
    );
  }

  // ==================== ERROR STATE ====================
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 max-w-md w-full p-8 text-center">
          <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ==================== SUCCESS STATE ====================
  if (!cvData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOP BAR */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-8 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            
            
            <div className="h-8 w-px bg-gray-200"></div>
            
            <div>
              <h1 className="text-lg font-bold text-gray-800">{cvData.title}</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                {cvData.personal_info?.full_name || 'CV'}
              </p>
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center gap-2.5 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {downloading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Downloading...
              </>
            ) : (
              <>
                <Download size={20} />
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-[1920px] mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT - INFO */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 h-fit">
            <div className="space-y-6">
              {/* HEADER */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {cvData.personal_info?.full_name || 'CV'}
                </h2>
                <p className="text-gray-600">
                  {cvData.personal_info?.professional_title || 'Professional'}
                </p>
              </div>

              {/* CONTACT INFO */}
              {cvData.personal_info && (
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  {cvData.personal_info.email && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Email</p>
                      <a
                        href={`mailto:${cvData.personal_info.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {cvData.personal_info.email}
                      </a>
                    </div>
                  )}
                  
                  {cvData.personal_info.phone && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Phone</p>
                      <a
                        href={`tel:${cvData.personal_info.phone}`}
                        className="text-blue-600 hover:underline"
                      >
                        {cvData.personal_info.phone}
                      </a>
                    </div>
                  )}
                  
                  {cvData.personal_info.location && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Location</p>
                      <p className="text-gray-700">{cvData.personal_info.location}</p>
                    </div>
                  )}

                  {cvData.personal_info.linkedin_url && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">LinkedIn</p>
                      <a
                        href={cvData.personal_info.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        View Profile
                      </a>
                    </div>
                  )}

                  {cvData.personal_info.website_url && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Website</p>
                      <a
                        href={cvData.personal_info.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        Visit
                      </a>
                    </div>
                  )}

                  {cvData.personal_info.github_url && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">GitHub</p>
                      <a
                        href={cvData.personal_info.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        View Projects
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* INFO BOX */}
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 mt-6">
                <p className="text-sm text-blue-700">
                  <span className="font-semibold">👀</span> This is a public CV view. No editing is allowed.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT - CV PREVIEW */}
          <div className="lg:sticky lg:top-24 h-fit">
            <CVPreview
              personalData={cvData.personal_info || {}}
              fieldsOrder={cvData.personal_info?.fields_order || []}
              profileData={cvData.profile_section || {}}
              educationData={cvData.education_section || {}}
              experienceData={cvData.experience_section || {}}
              skillsData={cvData.skills_section || {}}
              projectsData={cvData.projects_section || {}}
              certificatesData={cvData.certificates_section || {}}
              interestsData={cvData.interests_section || {}}
              languagesData={cvData.languages_section || {}}
              template={cvData.template || 'atlantic-blue'}
              customizeSettings={cvData.customize_settings || {}}
              cvId={cvData.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicCVView;