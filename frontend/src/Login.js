import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';

function Login({ setToken }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/login/', form);
      localStorage.setItem('token', res.data.access);
      setToken(res.data.access);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur connexion');
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await axios.post('http://127.0.0.1:8000/auth/google/', {
        token: credentialResponse.credential
      });
      localStorage.setItem('token', res.data.access);
      setToken(res.data.access);
      navigate('/');
    } catch (err) {
      setError('Connexion Google échouée');
      console.error(err.response?.data || err);
    }
  };

  return (
    <div>
      <h2>Se connecter</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Nom d’utilisateur" value={form.username} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Mot de passe" value={form.password} onChange={handleChange} required />
        <button type="submit">Se connecter</button>
      </form>

      <p>Ou se connecter avec Google :</p>
      <GoogleLogin onSuccess={handleGoogleLogin} onError={() => setError('Google login échoué')} />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <p>Pas encore inscrit ? <Link to="/signup">S’inscrire</Link></p>
    </div>
  );
}

export default Login;
