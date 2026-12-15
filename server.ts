import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const RR_SYSTEM_INSTRUCTION = `You are the official AI Assistant for RR Tech Labs (Digital-First Software Studio founded by Royal Rajawat, India with global operations).
You provide helpful, precise support about RR Tech Labs, its offline-first apps, legal terms, and custom software development services.

Key Apps in the RR Tech Labs ecosystem:
1. JobReady CV Maker: Offline-first professional resume builder for Android and Web.
2. Pure PDF Scanner & Editor: High-performance document scanner, cropping, signature, and PDF utility for Android.
3. Royal Calculator Vault: Secure cryptographic privacy vault disguised as a standard calculator for Android.

Key Engineering Pillars:
- Offline-First Architecture: Apps function fully without cloud dependency.
- Zero-Cloud Privacy: All private data (resumes, documents, vault media) stays 100% encrypted on device.
- Real-Time 3D WebGL Studio: Interactive WebGL 3D showcase and custom 3D web development.

Be polite, professional, concise, and helpful. Always represent RR Tech Labs and Founder Royal Rajawat with excellence.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction: RR_SYSTEM_INSTRUCTION,
      },
    });

    // If history is provided, we could optionally replay it, or just send message
    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text || 'Hello! Welcome to RR Tech Labs.' });
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    res.status(500).json({
      error: error?.message || 'Failed to generate response from Gemini AI assistant.',
    });
  }
});

const distDir = path.resolve(__dirname, 'dist');
app.use(express.static(distDir));

app.get('*', (_req, res) => {
  const indexPath = path.resolve(distDir, 'index.html');
  if (res.app.get('env') === 'development' || !path.extname(_req.path)) {
    // In dev vite handles index.html, in production static serves dist/index.html
    res.sendFile(indexPath, (err) => {
      if (err) {
        res.status(404).send('App is building or dist/index.html not found.');
      }
    });
  } else {
    res.status(404).send('Not Found');
  }
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, '0.0.0.0', () => {
  console.log(`RR Tech Labs full-stack server running on port ${PORT}`);
});
