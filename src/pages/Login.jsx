import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUser } from '../context/UserContext';
import { notify } from '../utils/notify.jsx';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { signIn, sendPhoneOTP } = useUser();
  const [isPhoneAuth, setIsPhoneAuth] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const result = await signIn(email, password);
    
    if (result.success) {
      notify.success(t('loginSuccess'));
      navigate('/');
    } else {
      notify.error(result.error);
    }
    
    setLoading(false);
  };

  const handleSendOTP = async () => {
    if (!phone) {
      notify.error(t('enterPhone'));
      return;
    }
    
    setLoading(true);
    const result = await sendPhoneOTP(phone);
    
    if (result.success) {
      setOtpSent(true);
      notify.success(t('otpSent'));
    } else {
      notify.error(result.error);
    }
    
    setLoading(false);
  };

  const handlePhoneLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // For phone authentication, we'll use signIn with phone and OTP
    // This is a simplified approach - in a real app, you might need to verify OTP first
    const result = await signIn(phone, otp);
    
    if (result.success) {
      notify.success(t('loginSuccess'));
      navigate('/');
    } else {
      notify.error(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto card rounded-3xl p-8 fade-in hover:shadow-xl transition-all duration-500">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center font-heading">
        {t('login')}
      </h1>
      
      {!isPhoneAuth ? (
        <form onSubmit={handleEmailLogin}>
          <div className="mb-6">
            <label className="form-label" htmlFor="email">
              {t('email')}
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
          </div>
          
          <div className="mb-8">
            <label className="form-label" htmlFor="password">
              {t('password')}
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold transition-all ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'btn-primary transform hover:scale-105'
            }`}
          >
            {loading ? t('loading') : t('signIn')}
          </button>
          
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsPhoneAuth(true)}
              className="text-primary-600 hover:text-primary-800 font-medium transform hover:scale-105 transition-transform"
            >
              {t('loginWithPhone')}
            </button>
          </div>
        </form>
      ) : (
        <div>
          {!otpSent ? (
            <div>
              <div className="mb-6">
                <label className="form-label" htmlFor="phone">
                  {t('phone')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  placeholder="+996 XXX XXX XXX"
                />
              </div>
              
              <button
                onClick={handleSendOTP}
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  loading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'btn-primary transform hover:scale-105'
                }`}
              >
                {loading ? t('loading') : t('sendOTP')}
              </button>
              
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setIsPhoneAuth(false)}
                  className="text-primary-600 hover:text-primary-800 font-medium transform hover:scale-105 transition-transform"
                >
                  {t('loginWithEmail')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePhoneLogin}>
              <div className="mb-6">
                <label className="form-label" htmlFor="otp">
                  {t('enterOTP')}
                </label>
                <input
                  type="text"
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="form-input"
                  placeholder="XXXXXX"
                />
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  loading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'btn-primary transform hover:scale-105'
                }`}
              >
                {loading ? t('loading') : t('signIn')}
              </button>
              
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-primary-600 hover:text-primary-800 font-medium transform hover:scale-105 transition-transform"
                >
                  {t('resendOTP')}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
      
      <div className="mt-8 text-center">
        <p className="text-gray-600">
          {t('noAccount')}{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-800 font-medium transform hover:scale-105 transition-transform">
            {t('signUp')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;