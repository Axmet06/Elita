import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { notify } from '../utils/notify';

const AdminLogin = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check credentials
    if (credentials.username === 'admin' && credentials.password === '12345') {
      // Save to localStorage
      localStorage.setItem('adminAuth', 'true');
      localStorage.setItem('adminLoginTime', Date.now().toString());
      
      notify.success(t('loginSuccess'));
      navigate('/admin');
    } else {
      notify.error(t('invalidCredentials'));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 card">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {t('adminLogin')}
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="form-label">
                {t('username')}
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="form-input"
                placeholder={t('username')}
                value={credentials.username}
                onChange={handleInputChange}
              />
            </div>
            <div className="mt-4">
              <label htmlFor="password" className="form-label">
                {t('password')}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="form-input"
                placeholder={t('password')}
                value={credentials.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            <button
              type="submit"
              className="btn-primary"
            >
              {t('login')}
            </button>
            
            <Link to="/" className="btn-secondary text-center">
              {t('backToHome')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;