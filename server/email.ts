import { MailService } from '@sendgrid/mail';

const mailService = new MailService();
const apiKey = process.env.SENDGRID_API_KEY;

if (!apiKey) {
  console.warn("SENDGRID_API_KEY environment variable not set. Email notifications will be disabled.");
} else {
  mailService.setApiKey(apiKey);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.log(`[EMAIL SIMULATION] Would send to ${params.to}: ${params.subject}`);
    return false;
  }

  try {
    await mailService.send({
      to: params.to,
      from: params.from, // This needs to be verified in SendGrid
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    console.log(`Email sent successfully to ${params.to}`);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    console.log(`[EMAIL FAILED] Content would have been sent to ${params.to}:`);
    console.log(`Subject: ${params.subject}`);
    console.log(`Body: ${params.text}`);
    return false;
  }
}

export function generateOrderConfirmationEmail(order: any): EmailParams {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Order Confirmation - Nursery</h2>
      
      <p>Dear ${order.customerName},</p>
      
      <p>Thank you for your order! We're excited to help you grow your garden.</p>
      
      <h3>Order Details:</h3>
      <ul>
        ${order.items.map((item: any) => `
          <li>${item.name} - Quantity: ${item.quantity} - $${(parseFloat(item.price) * item.quantity).toFixed(2)}</li>
        `).join('')}
      </ul>
      
      <p><strong>Total: $${order.total}</strong></p>
      
      <h3>${order.deliveryMethod === "pickup" ? "Pickup Information:" : "Delivery Information:"}</h3>
      <p>
        ${order.deliveryMethod === "pickup" 
          ? `<strong>Date:</strong> ${new Date(order.pickupDate).toLocaleDateString()}<br>
             <strong>Time:</strong> ${order.pickupTime}<br>
             <strong>Location:</strong> Xu's Nursery, Fremont, CA`
          : `<strong>Shipping Address:</strong><br>
             ${order.shippingAddress}<br>
             ${order.shippingCity}, ${order.shippingState} ${order.shippingZip}<br>
             <em>We'll ship your plants within 2-3 business days</em>`
        }
      </p>
      
      ${order.notes ? `<p><strong>Special Instructions:</strong> ${order.notes}</p>` : ''}
      
      <p>We'll send you updates as we prepare your order. ${order.deliveryMethod === "pickup" 
        ? "Please bring a valid ID when picking up your plants." 
        : "We'll provide tracking information once your plants are shipped."
      }</p>
      
      <p>If you have any questions, feel free to contact us.</p>
      
      <p>Happy gardening!<br>
      The Xu's Nursery Team</p>
    </div>
  `;

  const text = `
Order Confirmation - Nursery

Dear ${order.customerName},

Thank you for your order! We're excited to help you grow your garden.

Order Details:
${order.items.map((item: any) => `${item.name} - Quantity: ${item.quantity} - $${(parseFloat(item.price) * item.quantity).toFixed(2)}`).join('\n')}

Total: $${order.total}

${order.deliveryMethod === "pickup" ? "Pickup Information:" : "Delivery Information:"}
${order.deliveryMethod === "pickup" 
  ? `Date: ${new Date(order.pickupDate).toLocaleDateString()}
Time: ${order.pickupTime}
Location: Xu's Nursery, Fremont, CA`
  : `Shipping Address:
${order.shippingAddress}
${order.shippingCity}, ${order.shippingState} ${order.shippingZip}
We'll ship your plants within 2-3 business days`
}

${order.notes ? `Special Instructions: ${order.notes}` : ''}

We'll send you updates as we prepare your order. ${order.deliveryMethod === "pickup" 
  ? "Please bring a valid ID when picking up your plants." 
  : "We'll provide tracking information once your plants are shipped."
}

If you have any questions, feel free to contact us.

Happy gardening!
The Xu's Nursery Team
  `;

  return {
    to: order.customerEmail,
    from: 'yingjing.work@gmail.com', // Must be verified in SendGrid
    subject: `Order Confirmation - ${order.deliveryMethod === "pickup" ? "Pickup" : "Delivery"} on ${new Date(order.pickupDate).toLocaleDateString()}`,
    text,
    html,
  };
}