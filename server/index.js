import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const inquiries = [];

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', developer: 'Dinesh Kumar', timestamp: new Date().toISOString() });
});

app.post('/api/hire', async (req, res) => {
  const { name, email, service, budget, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and project details are required.' });
  }

  const record = {
    id: Date.now(),
    name,
    email,
    service: service || 'Custom Shopify / WordPress Store',
    budget: budget || 'Flexible',
    message,
    createdAt: new Date().toISOString()
  };
  inquiries.push(record);

  if (process.env.SMTP_PASS && process.env.SMTP_PASS !== 'your_app_password_here') {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: `"Portfolio Lead" <${process.env.SMTP_USER}>`,
        to: process.env.RECEIVER_EMAIL || 'dineshkumar2611997@gmail.com',
        subject: `New Project Brief: ${name} — ${service}`,
        text: `Name: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget}\nMessage: ${message}`
      });
    } catch (e) {
      console.error('SMTP warning:', e.message);
    }
  }

  return res.status(201).json({
    success: true,
    message: `Brief received, ${name}! Dinesh Kumar will reply within 24 hours.`,
    inquiry: record
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
