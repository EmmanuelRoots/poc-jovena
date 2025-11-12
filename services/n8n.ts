import type { ChatMessage } from '../types';

const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://n8n.arkeup.com/webhook-test/d2e539b6-25b6-4606-a6c2-10a47691179d'
const WEBHOOK_HEADER_NAME = import.meta.env.VITE_WEBHOOK_HEADER_NAME || 'X-API-Config';
const WEBHOOK_HEADER_VALUE = import.meta.env.VITE_WEBHOOK_HEADER_VALUE || 'd2e539b6-25b6-4606-a6c2-10a47691179d';

interface WebhookPayload {
  message: string;
  dataContext: string;
  history: ChatMessage[];
}

const sendRequest = async (payload: WebhookPayload, userId: string) => {
  
  try {
    const res = await fetch('https://n8n.arkeup.com/webhook/d2e539b6-25b6-4606-a6c2-10a47691179d', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        [WEBHOOK_HEADER_NAME]: WEBHOOK_HEADER_VALUE,
      },
      body: JSON.stringify({
        ...payload,
        userId: userId
      })
    });
    
    if (!res.ok) {
      throw new Error(`Webhook request failed with status ${res.status}`);
    }
    
    const dataRes = await res.json() as { output: string};
    console.log({dataRes});
    
    return JSON.stringify(dataRes.output);
  } catch (error) {
    console.error('n8n service error:', error);
    throw error;
  }
};

const ping = async () => {
  try {
    const res = await fetch(`https://n8n.arkeup.com/webhook/ping`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!res.ok) {
      throw new Error(`Ping failed with status ${res.status}`);
    }
    
    const dataRes = await res.json() as { output: string };
    return dataRes.output;
  } catch (error) {
    console.error('n8n ping error:', error);
    throw error;
  }
};

export default {
  sendRequest,
  ping
}