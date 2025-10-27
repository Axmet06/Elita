import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUser } from '../context/UserContext';
import { supabase } from '../utils/supabaseClient';
import { notify } from '../utils/notify.jsx';

const Register = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { signUp } = useUser(); // убедись, что функция signUp возвращается из контекста
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = form;

    if (password !== confirmPassword) {
      notify.error(t('passwordsDoNotMatch'));
      return;
    }

    if (password.length < 6) {
      notify.error(t('passwordTooShort'));
      return;
    }

    try {
      setLoading(true);
      const result = await signUp(email, password, name);

      if (result?.success) {
        notify.success(t('registrationSuccess'));
        navigate('/login');
      } else {
        notify.error(result?.error || t('somethingWentWrong'));
      }
    } catch (error) {
      notify.error(error.message || t('somethingWentWrong'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto card rounded-3xl p-8 fade-in hover:shadow-xl transition-all duration-500">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center font-heading">
        {t('register')}
      </h1>

      <form onSubmit={handleSubmit}>
        {['name', 'email', 'password', 'confirmPassword'].map((field) => (
          <div key={field} className="mb-6">
            <label className="form-label" htmlFor={field}>
              {t(field)}
            </label>
            <input
              type={field.includes('password') ? 'password' : field}
              id={field}
              value={form[field]}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'btn-primary transform hover:scale-105'
          }`}
        >
          {loading ? t('loading') : t('signUp')}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-gray-600">
          {t('haveAccount')}{' '}
          <Link
            to="/login"
            className="text-primary-600 hover:text-primary-800 font-medium transform hover:scale-105 transition-transform"
          >
            {t('signIn')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
