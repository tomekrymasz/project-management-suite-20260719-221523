import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.text();
    const signature = req.headers.get('x-signature');
    const secret = process.env.WEBHOOK_SECRET || 'secret';

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');

    if (signature !== expectedSignature) {
      return NextResponse.json({ error: 'Signature validation failed' }, { status: 401 });
    }

    const event = JSON.parse(payload);
    // Process workspace webhooks asynchronously, integrate automations etc.

    return NextResponse.json({ received: true, eventId: event.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
