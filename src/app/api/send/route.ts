import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

// Explicitly define the expected payload structure
interface TransmissionPayload {
  name?: string;
  email: string;
  budget?: string;
  type: string;
}

export async function POST(request: Request) {
  try {
    // Cast the unknown json() result to our interface
    const body = await request.json() as TransmissionPayload;
    const { name, email, budget, type } = body;

    const data = await resend.emails.send({
      from: 'Lysergic Systems <onboarding@resend.dev>',
      to: ['lysergic.services@gmail.com'],
      subject: `New ${type}: ${name || email}`,
      html: `
        <div style="font-family: sans-serif; background: #030303; color: #fff; padding: 20px;">
          <h2 style="color: #6366f1;">System Transmission Received</h2>
          <p><strong>Type:</strong> ${type}</p>
          <p><strong>Source:</strong> ${name || 'N/A'}</p>
          <p><strong>Protocol:</strong> ${email}</p>
          <p><strong>Payload/Budget:</strong> ${budget || 'Newsletter Subscription'}</p>
        </div>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Transmission failed' }, { status: 500 });
  }
}
