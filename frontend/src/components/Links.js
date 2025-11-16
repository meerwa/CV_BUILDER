import React, { useState, useEffect } from 'react';
import { Link2, Copy, Check, Eye, EyeOff, Trash2, RefreshCw, Share2 } from 'lucide-react';
import { cvAPI } from '../services/api';

function Links({ cvId }) {
  // ==================== STATES ====================
  const [cvLink, setCvLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // ==================== EFFECTS ====================
  useEffect(() => {
    if (cvId) {
      loadCVLink();
    }
  }, [cvId]);

  // ==================== FUNCTIONS ====================
  const loadCVLink = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await cvAPI.getLink(cvId);
      console.log('✅ CV Link loaded:', response);
      setCvLink(response);
    } catch (err) {
      console.error('❌ Error loading CV link:', err);
      setError('Failed to load link information');
    } finally {
      setLoading(false);
    }
  };

  const generateLink = async () => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      const response = await cvAPI.createLink(cvId);
      console.log('✅ CV Link generated:', response);
      setCvLink(response);
      setSuccess('Public link generated successfully!');
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('❌ Error generating link:', err);
      setError('Failed to generate public link');
    } finally {
      setSaving(false);
    }
  };

  const toggleLinkStatus = async (newStatus) => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      const response = await cvAPI.toggleLink(cvId, newStatus);
      console.log('✅ Link status toggled:', response);
      setCvLink(response);
      setSuccess(`Link ${newStatus ? 'activated' : 'deactivated'} successfully!`);
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('❌ Error toggling link:', err);
      setError('Failed to toggle link status');
    } finally {
      setSaving(false);
    }
  };

  const deleteLink = async () => {
    if (!window.confirm('Are you sure you want to delete this public link? The URL will no longer be accessible.')) {
      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      await cvAPI.deleteLink(cvId);
      console.log('✅ CV Link deleted');
      setCvLink(null);
      setSuccess('Public link deleted successfully!');
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('❌ Error deleting link:', err);
      setError('Failed to delete public link');
    } finally {
      setSaving(false);
    }
  };

  const copyToClipboard = async () => {
    if (!cvLink?.unique_token) return;
    
    const publicUrl = `http://127.0.0.1:3000/share/${cvLink.unique_token}`;
    
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setSuccess('Link copied to clipboard!');
      
      setTimeout(() => {
        setCopied(false);
        setSuccess(null);
      }, 2000);
    } catch (err) {
      console.error('❌ Error copying to clipboard:', err);
      setError('Failed to copy link');
    }
  };

  // ==================== LOADING STATE ====================
  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        <div className="flex items-center justify-center space-x-3">
          <div className="w-5 h-5 border-2 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading link information...</p>
        </div>
      </div>
    );
  }

  // ==================== MAIN UI ====================
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl flex items-center justify-center">
                <Link2 size={24} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Public Link</h2>
                <p className="text-sm text-gray-500 mt-1">Share your CV with a unique public URL</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Share2 size={20} className="text-gray-400" />
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
            <p className="text-green-700 font-medium">{success}</p>
          </div>
        )}

        {/* NO LINK YET */}
        {!cvLink && (
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 text-center border-2 border-dashed border-blue-200">
            <Link2 size={48} className="mx-auto text-blue-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Public Link Yet</h3>
            <p className="text-gray-600 mb-6">Create a shareable public link to let others view your CV</p>
            <button
              onClick={generateLink}
              disabled={saving}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {saving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Link2 size={20} />
                  Generate Public Link
                </>
              )}
            </button>
          </div>
        )}

        {/* LINK EXISTS */}
        {cvLink && (
          <div className="space-y-6">
            {/* LINK URL SECTION */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <p className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">Your Public Link</p>
              
              <div className="flex items-center gap-3 bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-500 mb-1">Full URL</p>
                  <p className="text-gray-800 font-mono text-sm break-all">
                    {`http://127.0.0.1:3000/share/${cvLink.unique_token}`}
                  </p>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="flex-shrink-0 p-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-lg transition-all hover:scale-105 disabled:opacity-50"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check size={20} />
                  ) : (
                    <Copy size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* STATISTICS SECTION */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
                <p className="text-sm text-purple-600 font-semibold mb-2">Views</p>
                <p className="text-3xl font-bold text-purple-700">{cvLink.view_count || 0}</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
                <p className="text-sm text-orange-600 font-semibold mb-2">Created</p>
                <p className="text-sm text-orange-700 font-mono">
                  {new Date(cvLink.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* LINK STATUS & ACTIONS */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">Link Status</p>
                  <div className="flex items-center gap-2">
                    {cvLink.is_active ? (
                      <>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-green-700 font-medium">Active</span>
                      </>
                    ) : (
                      <>
                        <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                        <span className="text-gray-600 font-medium">Inactive</span>
                      </>
                    )}
                  </div>
                </div>

                {/* TOGGLE BUTTON */}
                <button
                  onClick={() => toggleLinkStatus(!cvLink.is_active)}
                  disabled={saving}
                  className={`flex items-center gap-2.5 px-6 py-2.5 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    cvLink.is_active
                      ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                      : 'bg-green-50 text-green-600 hover:bg-green-100 border border-green-200'
                  }`}
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin"></div>
                  ) : cvLink.is_active ? (
                    <>
                      <EyeOff size={18} />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <Eye size={18} />
                      Activate
                    </>
                  )}
                </button>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3">
                <button
                  onClick={generateLink}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold rounded-lg border border-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                  title="Regenerate with a new token"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                  ) : (
                    <RefreshCw size={18} />
                  )}
                  <span>Regenerate</span>
                </button>

                <button
                  onClick={deleteLink}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-lg border border-red-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                  title="Delete this public link"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
                  ) : (
                    <Trash2 size={18} />
                  )}
                  <span>Delete</span>
                </button>
              </div>
            </div>

            {/* INFO BOX */}
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
              <p className="text-sm text-blue-700">
                <span className="font-semibold">💡 Tip:</span> Share this link with recruiters or anyone you want to view your CV. You can deactivate it anytime without deleting it.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Links;