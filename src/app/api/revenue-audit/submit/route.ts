import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const emailFrom = process.env.EMAIL_FROM || '"Suite Capacity" <onboarding@resend.dev>';
const internalTeamEmails = [
  process.env.INTERNAL_TEAM_EMAIL || 'suitecapacity.dev@gmail.com',
  'suitecapacity@gmail.com',
].filter(Boolean);

interface RevenueAuditPayload {
  name?: string;
  email?: string;
  address?: string;
  town?: string;
  bedrooms?: string;
  notes?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RevenueAuditPayload;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const address = body.address?.trim();
    const town = body.town?.trim();
    const bedrooms = body.bedrooms?.trim();

    if (!name || !email || !address || !town || !bedrooms) {
      return NextResponse.json({ success: false, error: 'Missing required fields.' }, { status: 400 });
    }

    const rows = [
      ['Name', name],
      ['Email', email],
      ['Property address', address],
      ['Town', town],
      ['Bedrooms', bedrooms],
      ['Notes', body.notes?.trim() || 'None'],
    ];

    const html = `
      <h2>New revenue audit request</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:6px 12px 6px 0;font-weight:600;color:#374151;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;color:#111827;">${escapeHtml(value)}</td></tr>`,
          )
          .join('')}
      </table>
    `;

    const hasSmtp = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

    if (hasSmtp) {
      await transporter.sendMail({
        from: emailFrom,
        to: internalTeamEmails,
        replyTo: email,
        subject: `Revenue audit: ${town} / ${name}`,
        html,
      });
    } else {
      console.log('Revenue audit submission (SMTP not configured):', Object.fromEntries(rows));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Revenue audit form error:', error);
    return NextResponse.json({ success: false, error: 'Failed to process submission.' }, { status: 500 });
  }
}
