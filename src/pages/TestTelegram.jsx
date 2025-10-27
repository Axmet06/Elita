import React, { useState } from 'react';

const TestTelegram = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testTelegramConnection = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
      const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

      if (!token || !chatId) {
        setResult({
          success: false,
          message: 'Telegram credentials not found in environment variables'
        });
        setLoading(false);
        return;
      }

      const message = 'Test message from Elita Shop - Telegram integration is working!';

      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult({
          success: true,
          message: 'Telegram notification sent successfully!',
          data: data
        });
      } else {
        setResult({
          success: false,
          message: `Error: ${data.description}`,
          data: data
        });
      }
    } catch (error) {
      setResult({
        success: false,
        message: `Network error: ${error.message}`
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Telegram Connection Test</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Current Configuration</h2>
        <div className="space-y-2">
          <p><strong>Bot Token:</strong> {import.meta.env.VITE_TELEGRAM_BOT_TOKEN ? '✓ Set' : '✗ Not set'}</p>
          <p><strong>Chat ID:</strong> {import.meta.env.VITE_TELEGRAM_CHAT_ID || 'Not set'}</p>
        </div>
      </div>

      <button
        onClick={testTelegramConnection}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
      >
        {loading ? 'Testing...' : 'Test Telegram Connection'}
      </button>

      {result && (
        <div className={`mt-6 p-4 rounded ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <h3 className="font-bold mb-2">{result.success ? 'Success!' : 'Error'}</h3>
          <p>{result.message}</p>
          {result.data && (
            <details className="mt-2">
              <summary>Response Details</summary>
              <pre className="mt-2 text-xs overflow-auto">{JSON.stringify(result.data, null, 2)}</pre>
            </details>
          )}
        </div>
      )}

      <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <h3 className="font-bold text-yellow-800">Troubleshooting Guide</h3>
        <ul className="list-disc list-inside mt-2 text-yellow-700 space-y-1">
          <li>Make sure your bot token is correct</li>
          <li>Add your bot to the chat/group where you want to receive notifications</li>
          <li>Send a message in the chat after adding the bot</li>
          <li>Get the correct chat ID using https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates</li>
          <li>For groups, the chat ID should be a negative number</li>
        </ul>
      </div>
    </div>
  );
};

export default TestTelegram;