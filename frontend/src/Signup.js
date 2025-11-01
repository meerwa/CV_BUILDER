import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { FileText, Mail, Lock, User, AlertCircle, ArrowRight, Sparkles, Check } from 'lucide-react';

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://127.0.0.1:8000/api/signup/', form);
      navigate('/login');
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        if (data.email) setError(data.email[0]);
        else if (data.username) setError(data.username[0]);
        else if (data.detail) setError(data.detail);
        else setError('Erreur lors de l\'inscription');
      } else {
        setError('Erreur lors de l\'inscription');
      }
      console.error(data);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async (credentialResponse) => {
    setLoading(true);
    setError('');

    try {
      await axios.post('http://127.0.0.1:8000/api/auth/google/', {
        token: credentialResponse.credential
      });
      navigate('/login');
    } catch (err) {
      setError('Inscription Google échouée');
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50 p-4 relative overflow-hidden">
      {/* Éléments de décoration animés */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Carte d'inscription */}
      <div className="relative w-full max-w-md">
        {/* Effet de glow derrière la carte */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-3xl blur-2xl opacity-20 scale-105"></div>
        
        <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-pink-100">
          {/* En-tête */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl mb-4 shadow-lg shadow-pink-500/30 transform hover:scale-110 transition-transform duration-300">
              <FileText className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
              CVify
            </h1>
            <p className="text-gray-600 text-sm flex items-center justify-center gap-1">
              <Sparkles size={14} className="text-pink-500" />
              Créez votre compte et commencez gratuitement
            </p>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 animate-shake">
              <AlertCircle className="text-rose-500 flex-shrink-0" size={20} />
              <span className="text-rose-700 text-sm font-medium">{error}</span>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Champ Nom d'utilisateur */}
            <div className="group">
              <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                Nom d'utilisateur
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-500 transition-colors pointer-events-none z-10" size={20} />
                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Choisissez un nom d'utilisateur"
                  value={form.username}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-800 placeholder-gray-400 focus:bg-white focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Champ Email */}
            <div className="group">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-500 transition-colors pointer-events-none z-10" size={20} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="votre.email@exemple.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-800 placeholder-gray-400 focus:bg-white focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Champ Mot de passe */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-500 transition-colors pointer-events-none z-10" size={20} />
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Créez un mot de passe sécurisé"
                  value={form.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  minLength="6"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl text-gray-800 placeholder-gray-400 focus:bg-white focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <p className="mt-2 text-xs text-gray-500 flex items-center gap-1.5">
                <Check size={14} className="text-pink-500" />
                Minimum 6 caractères
              </p>
            </div>

            {/* Bouton d'inscription */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-500/40 hover:shadow-xl hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Création en cours...
                </>
              ) : (
                <>
                  Créer mon compte
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Séparateur */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">OU</span>
            </div>
          </div>

          {/* Bouton Google */}
          <div className="google-signup-wrapper">
            <GoogleLogin 
              onSuccess={handleGoogleSignup} 
              onError={() => setError('Inscription Google échouée')}
              text="signup_with"
              theme="outline"
              size="large"
              width="100%"
            />
          </div>

          {/* Lien de connexion */}
          <p className="mt-6 text-center text-sm text-gray-600">
            Vous avez déjà un compte ?{' '}
            <Link
              to="/login"
              className="font-semibold text-pink-600 hover:text-rose-600 transition-colors relative inline-block"
            >
              Se connecter
            </Link>
          </p>

          {/* Conditions d'utilisation */}
          <p className="mt-4 text-center text-xs text-gray-500 leading-relaxed">
            En vous inscrivant, vous acceptez nos{' '}
            <a href="#" onClick={(e) => e.preventDefault()} className="text-pink-600 hover:text-rose-600 transition-colors underline">
              Conditions d'utilisation
            </a>{' '}
            et notre{' '}
            <a href="#" onClick={(e) => e.preventDefault()} className="text-pink-600 hover:text-rose-600 transition-colors underline">
              Politique de confidentialité
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          50% { transform: translateX(10px); }
          75% { transform: translateX(-5px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
        
        /* Style pour le bouton Google */
        .google-signup-wrapper {
          display: flex;
          justify-content: center;
        }
        .google-signup-wrapper > div {
          width: 100% !important;
        }
        .google-signup-wrapper iframe {
          width: 100% !important;
          height: 48px !important;
          border-radius: 12px !important;
        }
      `}</style>
    </div>
  );
}

export default Signup;