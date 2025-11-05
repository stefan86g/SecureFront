import axios from 'axios';
import { encryptMessage, decryptMessage } from '../utils/crypto';

const isDev = import.meta.env.MODE === 'development';

const API_URL = isDev
  ? 'https://localhost:4000/api/messages'
  : '/api/messages';

axios.defaults.withCredentials = true;

// --- Send message ---
export const sendMessage = async (text: string) => {
  try {
    const { encrypted, iv } = encryptMessage(text); // generate IV
    const res = await axios.post(API_URL, { text: encrypted, iv });
    return res.data;
  } catch (err: any) {
    console.error('Send message error:', err);
    throw new Error(err.response?.data?.error || err.message);
  }
};

// --- Subscribe to SSE ---
export const subscribeMessages = (
  onMessage: (msg: { sender: string; text: string }) => void
) => {
  const streamUrl = isDev
    ? 'https://localhost:4000/api/messages/stream'
    : '/api/messages/stream';

  const evtSource = new EventSource(streamUrl, { withCredentials: true });

  evtSource.onopen = () => console.log('✅ SSE connected');
  evtSource.onerror = (err) => console.error('❌ SSE error', err);

  evtSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      console.log('SSE message received:', data);
      console.log('Message received:', data.text);

      // data.text is already plain text, no need to decrypt it
      onMessage(data);
    } catch (e) {
      console.error('Error parsing SSE message', e);
    }
  };

  return evtSource;
};