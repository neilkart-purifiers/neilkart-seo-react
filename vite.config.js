import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Local stand-in for the Vercel function in api/lead.js, so the forms work with `npm run dev`.
// Reads RESEND_API_KEY etc. from .env.local (never exposed to the browser: no VITE_ prefix).
function leadApi(env) {
  return {
    name: 'lead-api',
    configureServer(server) {
      server.middlewares.use('/api/lead', async (req, res) => {
        const send = (status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)); };
        if (req.method !== 'POST') return send(405, { error: 'Method not allowed' });
        let raw = '';
        for await (const chunk of req) { raw += chunk; if (raw.length > 50_000) return send(413, { error: 'Too large' }); }
        let body;
        try { body = JSON.parse(raw); } catch { return send(400, { error: 'Invalid JSON' }); }
        const { handleLead } = await server.ssrLoadModule('/server/lead.js');
        const out = await handleLead(body, { ...process.env, ...env }, { dryRun: true });
        send(out.status, out.body);
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), leadApi(loadEnv(mode, process.cwd(), ''))],
  build: { assetsInlineLimit: process.env.INLINE ? 1e8 : 4096 },
}));
