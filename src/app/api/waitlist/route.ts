import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name } = body;

    // Validate input
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    if (!name || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      );
    }

    // Get environment variables
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const WAITLIST_EMAIL = process.env.WAITLIST_EMAIL || 'thesmokecurtainguy@gmail.com';

    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY not configured');
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    // Send email via Resend
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Building Code Academy <onboarding@resend.dev>',
        to: [WAITLIST_EMAIL],
        reply_to: email,
        subject: `🎯 New Waitlist Signup: ${name}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 28px;">🎉 New Waitlist Signup!</h1>
            </div>
            
            <div style="background: #f9fafb; padding: 40px 20px; border-radius: 0 0 8px 8px;">
              <div style="background: white; padding: 30px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <h2 style="color: #374151; margin-top: 0;">Contact Information</h2>
                
                <div style="margin: 20px 0; padding: 15px; background: #f3f4f6; border-radius: 6px;">
                  <p style="margin: 8px 0; color: #374151;">
                    <strong>Name:</strong> ${name}
                  </p>
                  <p style="margin: 8px 0; color: #374151;">
                    <strong>Email:</strong> <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
                  </p>
                </div>

                <div style="margin: 20px 0; padding: 15px; background: #eff6ff; border-left: 4px solid #3b82f6; border-radius: 6px;">
                  <p style="margin: 0; color: #1e40af; font-size: 14px;">
                    <strong>📝 Action Required:</strong> Add this email to your waitlist spreadsheet or CRM.
                  </p>
                </div>

                <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />

                <p style="color: #6b7280; font-size: 14px; margin: 0;">
                  <strong>Submitted:</strong> ${new Date().toLocaleString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZoneName: 'short'
                  })}
                </p>
                
                <p style="color: #6b7280; font-size: 14px; margin: 10px 0 0 0;">
                  <strong>Source:</strong> buildingcode.academy waitlist
                </p>
              </div>
            </div>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Resend API error:', error);
      return NextResponse.json(
        { error: 'Failed to send notification' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Successfully joined waitlist' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing waitlist signup:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

