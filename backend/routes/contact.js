import express from 'express';
import {rateLimit} from 'express-rate-limit';
import Message from '../models/Message.js';
import {z} from 'zod';
import nodemailer from 'nodemailer';

const router = express.Router();

// Rate limiter: max 5 contact submissions per 15 minutes per IP
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {error: 'Too many messages sent. Please try again in 15 minutes.'},
});

// Zod validation schema
const contactSchema = z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
    email: z.string().trim().email('Please enter a valid email address'),
    message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
});

// Optional Nodemailer transporter (only sends if EMAIL_USER & EMAIL_PASS are set)
const sendNotificationEmail = async ({ name, email, message }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Portfolio Message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  });
};

// POST /api/contact - Validate, save to MongoDB, and send email notification
router.post('/', contactLimiter, async (req,res) => {
    try {
        const parsed = contactSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                error: parsed.error.issues[0]?.message || 'Invalid input',
            });
        }

        const {name, email, message} = parsed.data;
        const newMessage = new Message({name, email, message});
        const saved = await newMessage.save();

        // Save email notification (don't fail the request if email fails)
        try {
            await sendNotificationEmail({name, email, message});
        } catch (mailErr) {
            console.error('Email notification failed:', mailErr.message);
        }

        res.status(201).json({success: true, data: saved});
    } catch (err) {
        console.error('Contact save error:', err);
        res.status(500).json({
            error: 'Failed to save message',
            details: err.message
        });
    }
});

export default router;