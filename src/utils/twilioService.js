// Browser-compatible Twilio SMS service
// Safely access environment variables in browser environment
const accountSid = typeof import.meta !== 'undefined' && import.meta.env?.VITE_TWILIO_ACCOUNT_SID 
  ? import.meta.env.VITE_TWILIO_ACCOUNT_SID 
  : undefined;

const authToken = typeof import.meta !== 'undefined' && import.meta.env?.VITE_TWILIO_AUTH_TOKEN 
  ? import.meta.env.VITE_TWILIO_AUTH_TOKEN 
  : undefined;

const messagingServiceSid = typeof import.meta !== 'undefined' && import.meta.env?.VITE_TWILIO_MESSAGING_SID 
  ? import.meta.env.VITE_TWILIO_MESSAGING_SID 
  : undefined;

// Twilio API endpoint
const TWILIO_API_URL = accountSid 
  ? `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`
  : null;

// Function to format phone number for Kyrgyzstan
const formatPhoneNumber = (phone) => {
  // Remove all non-digit characters
  let cleaned = phone.replace(/\D/g, '');
  
  // If it starts with 0, replace with country code
  if (cleaned.startsWith('0')) {
    cleaned = '996' + cleaned.substring(1);
  }
  
  // If it doesn't start with + or country code, add Kyrgyzstan country code
  if (!cleaned.startsWith('+') && !cleaned.startsWith('996')) {
    cleaned = '996' + cleaned;
  }
  
  // Add + if missing
  if (!cleaned.startsWith('+')) {
    cleaned = '+' + cleaned;
  }
  
  return cleaned;
};

export const sendSMS = async (to, message) => {
  // Validate credentials
  if (!accountSid || !authToken) {
    console.warn('Twilio credentials not found. Check your environment variables.');
    return { success: false, error: 'Twilio credentials not found' };
  }
  
  // Validate input
  if (!to || !message) {
    return { success: false, error: 'Phone number and message are required' };
  }
  
  // Format phone number
  const formattedPhone = formatPhoneNumber(to);
  
  try {
    // Create form data for the request
    const formData = new FormData();
    formData.append('To', formattedPhone);
    formData.append('Body', message);
    if (messagingServiceSid) {
      formData.append('MessagingServiceSid', messagingServiceSid);
    }
    
    // Send request to Twilio API
    const response = await fetch(TWILIO_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + btoa(`${accountSid}:${authToken}`),
      },
      body: formData
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Twilio API error: ${response.status} - ${errorText}`);
    }
    
    const result = await response.json();
    console.log('✅ SMS sent successfully:', result.sid);
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error('❌ Error sending SMS:', error);
    return { success: false, error: error.message };
  }
};