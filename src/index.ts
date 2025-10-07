import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import pino from 'pino';
import { router as api } from './routes/api';
import { startReminderCron } from './jobs/reminders';

dotenv.config();
const app = express();
const logger = pino({ transport: { target: 'pino-pretty' }});

app.use(express.json({ limit: '1mb' }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api', api);

const port = process.env.PORT || 3000;
app.listen(port, () => logger.info(`API listening on :${port}`));

startReminderCron();

