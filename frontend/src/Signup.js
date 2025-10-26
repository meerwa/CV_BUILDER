import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';

function Signup({ setToken }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/signup/', form);
      localStorage.setItem('token', res.data.access);
      setToken(res.data.access);
      navigate('/');
    } catch (err) {
      // Gestion détaillée des erreurs
      if (err.response?.data?.username) {
        setError('Ce nom d’utilisateur existe déjà.');
      } else if (err.response?.data?.email) {
        setError('Cet email est déjà utilisé.');
      } else {
        setError(err.response?.data?.detail || 'Erreur inscription');
      }
      console.error(err.response?.data);
    }
  };

  const handleGoogleSignup = async (credentialResponse) => {
    try {
      const res = await axios.post('http://127.0.0.1:8000/auth/google/', {
        token: credentialResponse.credential
      });
      localStorage.setItem('token', res.data.access);
      setToken(res.data.access);
      navigate('/');
    } catch (err) {
      setError('Inscription Google échouée');
      console.error(err.response?.data || err);
    }
  };

  return (
    <div>
      <h2>S’inscrire</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Nom d’utilisateur" value={form.username} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Mot de passe" value={form.password} onChange={handleChange} required />
        <button type="submit">S’inscrire</button>
      </form>

      <p>Ou s’inscrire avec Google :</p>
      <GoogleLogin onSuccess={handleGoogleSignup} onError={() => setError('Google login échoué')} />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <p>Vous avez déjà un compte ? <Link to="/login">Se connecter</Link></p>
    </div>
  );
}

export default Signup;
