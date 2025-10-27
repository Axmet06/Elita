import React, { useState } from 'react';
import { sendSMS } from '../utils/twilioService';
import { useTranslation } from 'react-i18next';

const TestTwilio = () => {
  const { t, i18n } = useTranslation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('Test message from Elita Shop');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSendSMS = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    
    try {
      const response = await sendSMS(phoneNumber, message);
      setResult(response);
    } catch (error) {
      setResult({ success: false, error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto card rounded-3xl p-8 fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 font-heading">
        Twilio SMS Test
      </h1>
      
      <form onSubmit={handleSendSMS} className="mb-8">
        <div className="mb-6">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+996XXXXXXXXX"
            className="form-input"
            required
          />
        </div>
        
        <div className="mb-8">
          <label className="form-label">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="form-input"
            rows="4"
            required
          ></textarea>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'btn-primary'
          }`}
        >
          {loading ? 'Sending...' : 'Send SMS'}
        </button>
      </form>
      
      {result && (
        <div className={`p-6 rounded-2xl ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <h2 className="font-bold text-lg mb-3">Result:</h2>
          <pre className="whitespace-pre-wrap break-words">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default TestTwilio;