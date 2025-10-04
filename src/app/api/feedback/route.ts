import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { v4 as uuidv4 } from 'uuid';

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  CONTACT_EMAIL,
} = process.env;

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: false, // use TLS (587)
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    const newFeedbackSubmission = await req.json();

    const currentDate = new Date();
    const dateString = currentDate.toLocaleDateString('en-CA'); // YYYY-MM-DD
    const timeString = currentDate.toLocaleTimeString('en-GB'); // HH:MM:SS (24-hour)

    const feedbackId = uuidv4();

    // Construct email content
    const subject = `📩 New Feedback Received (ID: ${feedbackId})`;
    const textBody = `
You have received new feedback:

ID: ${feedbackId}
Date: ${dateString}
Time: ${timeString}

Feedback Data:
${JSON.stringify(newFeedbackSubmission, null, 2)}
    `;

    const htmlBody = `
      <h2>📩 New Feedback Received</h2>
      <p><strong>ID:</strong> ${feedbackId}</p>
      <p><strong>Date:</strong> ${dateString}</p>
      <p><strong>Time:</strong> ${timeString}</p>
      <h3>Feedback Data:</h3>
      <pre>${JSON.stringify(newFeedbackSubmission, null, 2)}</pre>
    `;

    await transporter.sendMail({
      from: `"Feedback Bot" <${SMTP_USER}>`,
      to: CONTACT_EMAIL,
      subject,
      text: textBody,
      html: htmlBody,
    });

    // console.log('✅ Feedback email sent');
    return NextResponse.json({ message: 'Feedback submitted successfully!' }, { status: 201 });
  } catch (error) {
    console.error('❌ Error sending feedback email:', error);
    let errorMessage = 'Failed to submit feedback.';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}
