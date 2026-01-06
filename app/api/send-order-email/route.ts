import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, customerInfo, selectedSlot, total, orderId } = body;

    // Generate email HTML
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 20px; background: #f5f5f7; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; }
            .header { background: #004D3C; color: white; padding: 30px 20px; text-align: center; }
            .content { padding: 30px 20px; }
            .order-id { background: #f2f2f7; padding: 12px; border-radius: 8px; text-align: center; margin: 20px 0; font-size: 18px; font-weight: bold; }
            .section { margin: 20px 0; }
            .section-title { font-size: 14px; color: #86868b; text-transform: uppercase; margin-bottom: 10px; }
            .item { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f2f2f7; }
            .total { display: flex; justify-content: space-between; padding: 15px 0; font-size: 20px; font-weight: bold; color: #004D3C; }
            .info-row { padding: 8px 0; }
            .label { color: #86868b; }
            .value { font-weight: 500; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">☕ Nouvelle Commande</h1>
              <p style="margin: 5px 0 0 0; opacity: 0.9;">Click & Collect</p>
            </div>
            <div class="content">
              <div class="order-id">${orderId}</div>
              
              <div class="section">
                <div class="section-title">Client</div>
                <div class="info-row"><span class="label">Nom:</span> <span class="value">${customerInfo.firstName} ${customerInfo.lastName}</span></div>
                <div class="info-row"><span class="label">Email:</span> <span class="value">${customerInfo.email}</span></div>
                <div class="info-row"><span class="label">Téléphone:</span> <span class="value">${customerInfo.phone}</span></div>
              </div>

              <div class="section">
                <div class="section-title">Créneau de retrait</div>
                <div style="font-size: 18px; font-weight: bold;">${selectedSlot.time}</div>
              </div>

              <div class="section">
                <div class="section-title">Articles (${items.length})</div>
                ${items.map((item: any) => `
                  <div class="item">
                    <div>
                      <div style="font-weight: 500;">${item.product.name}</div>
                      ${item.variant ? `<div style="font-size: 13px; color: #86868b;">${item.variant}</div>` : ''}
                      ${item.notes ? `<div style="font-size: 13px; color: #86868b;">Note: ${item.notes}</div>` : ''}
                    </div>
                    <div style="text-align: right;">
                      <div>x${item.quantity}</div>
                      <div style="font-weight: 500;">${(item.product.price * item.quantity).toFixed(2)} €</div>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="total">
                <span>Total</span>
                <span>${total.toFixed(2)} €</span>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email
    const data = await resend.emails.send({
      from: 'Cascara <onboarding@resend.dev>',
      to: [process.env.NOTIFICATION_EMAIL || 'your_email@example.com'],
      subject: `Nouvelle commande ${orderId} - ${selectedSlot.time}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
