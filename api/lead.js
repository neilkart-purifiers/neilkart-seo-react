// Vercel serverless function: POST /api/lead. See server/lead.js.
import { handleLead } from '../server/lead.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { status, body } = await handleLead(req.body, process.env);
  return res.status(status).json(body);
}
