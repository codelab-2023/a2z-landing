import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { registerLeadIntake } from './lead-intake.js';

const port = Number(process.env.PORT || 5051);
const origins = new Set(['https://a2z-aaradhya.com', 'https://www.a2z-aaradhya.com']);
const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: (origin, callback) => callback(null, !origin || origins.has(origin)) }));
app.use(express.json({ limit: '32kb' }));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
registerLeadIntake(app);

app.listen(port, () => console.log(`A2Z Lead Intake running on port ${port}`));
