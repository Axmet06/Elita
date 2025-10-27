// Simple test for Twilio integration
import { sendSMS } from './twilioService';

// This is just for testing purposes - in a real app, you would call this when needed
export const testTwilioIntegration = async () => {
  console.log('Testing Twilio integration...');
  
  // In a real scenario, you would use actual phone numbers
  // For testing, we'll just log the function
  console.log('Twilio service loaded successfully');
  console.log('sendSMS function:', typeof sendSMS);
  
  // Uncomment the following lines to actually send a test SMS
  // const result = await sendSMS('+996700123456', 'Test message from Elita Shop');
  // console.log('SMS result:', result);
};