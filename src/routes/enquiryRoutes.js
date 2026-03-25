const { protect, authorize } = require("../middleware/auth");
const Enquiry = require("../models/Enquiry");
const nodemailer = require("nodemailer");

// Gmail transporter setup - credentials from .env
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Beautiful HTML email template
const getOwnerEmailHTML = (data) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Enquiry</title>
</head>
<body style="margin:0; padding:0; background:#f1f5f9; font-family:'Segoe UI', Arial, sans-serif;">
  <div style="max-width:600px; margin:30px auto; background:white; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,0.10);">
    
    <!-- Header -->
    <div style="background:linear-gradient(135deg, #f59e0b, #d97706); padding:32px 36px; text-align:center;">
      <div style="width:60px; height:60px; background:rgba(255,255,255,0.2); border-radius:50%; display:inline-flex; align-items:center; justify-content:center; margin-bottom:12px;">
        <span style="font-size:28px;">📩</span>
      </div>
      <h1 style="margin:0; color:white; font-size:24px; font-weight:800; letter-spacing:-0.5px;">New Product Enquiry!</h1>
      <p style="margin:8px 0 0; color:rgba(255,255,255,0.85); font-size:14px;">A customer is interested in your product</p>
    </div>

    <!-- Product Info -->
    <div style="background:#fffbeb; border-bottom:2px solid #fde68a; padding:18px 36px;">
      <p style="margin:0 0 4px; font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; letter-spacing:1px;">Enquiry About</p>
      <p style="margin:0; font-size:18px; font-weight:800; color:#0f172a;">${data.productName}</p>
      ${data.productModel ? `<p style="margin:4px 0 0; font-size:13px; color:#78716c;">Model: <strong>${data.productModel}</strong></p>` : ''}
    </div>

    <!-- Customer Details -->
    <div style="padding:28px 36px;">
      <h2 style="margin:0 0 20px; font-size:16px; font-weight:700; color:#0f172a; border-bottom:2px solid #f1f5f9; padding-bottom:12px;">👤 Customer Details</h2>
      
      <table style="width:100%; border-collapse:collapse;">
        <tr>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9; width:35%;">
            <span style="font-size:12px; color:#94a3b8; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">Name</span>
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px; font-weight:700; color:#0f172a;">${data.name}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <span style="font-size:12px; color:#94a3b8; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">📧 Email</span>
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <a href="mailto:${data.email}" style="font-size:14px; font-weight:600; color:#f59e0b; text-decoration:none;">${data.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <span style="font-size:12px; color:#94a3b8; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">📞 Phone</span>
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <a href="tel:${data.phone}" style="font-size:14px; font-weight:700; color:#0f172a; text-decoration:none;">${data.phone}</a>
          </td>
        </tr>
        ${data.company ? `
        <tr>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <span style="font-size:12px; color:#94a3b8; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">🏢 Company</span>
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #f1f5f9;">
            <span style="font-size:14px; font-weight:600; color:#0f172a;">${data.company}</span>
          </td>
        </tr>
        ` : ''}
        ${data.message ? `
        <tr>
          <td style="padding:10px 0; vertical-align:top;">
            <span style="font-size:12px; color:#94a3b8; font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">💬 Message</span>
          </td>
          <td style="padding:10px 0;">
            <div style="background:#f8fafc; border-left:3px solid #f59e0b; padding:12px 16px; border-radius:0 8px 8px 0;">
              <p style="margin:0; font-size:14px; color:#374151; line-height:1.6;">${data.message}</p>
            </div>
          </td>
        </tr>
        ` : ''}
      </table>
    </div>

    <!-- Action Buttons -->
    <div style="padding:0 36px 28px; display:flex; gap:12px;">
      <a href="mailto:${data.email}?subject=Re: Enquiry for ${data.productName}" 
        style="display:inline-block; background:linear-gradient(135deg, #f59e0b, #d97706); color:white; text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:700; font-size:14px; margin-right:12px;">
        ✉️ Reply to Customer
      </a>
      <a href="tel:${data.phone}" 
        style="display:inline-block; background:#0f172a; color:white; text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:700; font-size:14px;">
        📞 Call Customer
      </a>
    </div>

    <!-- Footer -->
    <div style="background:#f8fafc; padding:20px 36px; text-align:center; border-top:1px solid #e2e8f0;">
      <p style="margin:0; font-size:12px; color:#94a3b8;">
        This enquiry was submitted via <strong style="color:#f59e0b;">M/s. AMTECH SYSTEMS</strong> website
      </p>
      <p style="margin:6px 0 0; font-size:11px; color:#cbd5e1;">
        ${new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}
      </p>
    </div>
  </div>
</body>
</html>
`;

// Customer confirmation email
const getCustomerEmailHTML = (data) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Enquiry Confirmation</title>
</head>
<body style="margin:0; padding:0; background:#f1f5f9; font-family:'Segoe UI', Arial, sans-serif;">
  <div style="max-width:600px; margin:30px auto; background:white; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,0.10);">
    
    <!-- Header -->
    <div style="background:linear-gradient(135deg, #f59e0b, #d97706); padding:32px 36px; text-align:center;">
      <div style="width:60px; height:60px; background:rgba(255,255,255,0.2); border-radius:50%; display:inline-flex; align-items:center; justify-content:center; margin-bottom:12px;">
        <span style="font-size:28px;">✅</span>
      </div>
      <h1 style="margin:0; color:white; font-size:24px; font-weight:800;">Enquiry Received!</h1>
      <p style="margin:8px 0 0; color:rgba(255,255,255,0.85); font-size:14px;">Thank you for contacting M/s. AMTECH SYSTEMS</p>
    </div>

    <!-- Body -->
    <div style="padding:32px 36px;">
      <p style="font-size:16px; color:#0f172a; font-weight:600;">Dear ${data.name},</p>
      <p style="font-size:14px; color:#475569; line-height:1.7;">
        Thank you for your interest in our products. We have received your enquiry for 
        <strong style="color:#f59e0b;">${data.productName}</strong> and our team will get back to you within <strong>24 hours</strong>.
      </p>

      <!-- Enquiry Summary -->
      <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:20px; margin:20px 0;">
        <p style="margin:0 0 12px; font-size:12px; font-weight:700; color:#92400e; text-transform:uppercase; letter-spacing:1px;">Your Enquiry Summary</p>
        <p style="margin:4px 0; font-size:13px; color:#374151;"><strong>Product:</strong> ${data.productName}</p>
        ${data.productModel ? `<p style="margin:4px 0; font-size:13px; color:#374151;"><strong>Model:</strong> ${data.productModel}</p>` : ''}
        <p style="margin:4px 0; font-size:13px; color:#374151;"><strong>Your Name:</strong> ${data.name}</p>
        <p style="margin:4px 0; font-size:13px; color:#374151;"><strong>Your Phone:</strong> ${data.phone}</p>
      </div>

      <p style="font-size:14px; color:#475569; line-height:1.7;">
        For urgent queries, you can reach us directly at:
      </p>
      <div style="display:flex; gap:12px; margin:16px 0;">
        <a href="tel:${process.env.CONTACT_PHONE}" style="display:inline-block; background:#0f172a; color:white; text-decoration:none; padding:10px 20px; border-radius:8px; font-weight:700; font-size:13px; margin-right:8px;">📞 ${process.env.CONTACT_PHONE}</a>
        <a href="mailto:${process.env.CONTACT_EMAIL}" style="display:inline-block; background:linear-gradient(135deg,#f59e0b,#d97706); color:white; text-decoration:none; padding:10px 20px; border-radius:8px; font-weight:700; font-size:13px;">✉️ ${process.env.CONTACT_EMAIL}</a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#f8fafc; padding:20px 36px; text-align:center; border-top:1px solid #e2e8f0;">
      <p style="margin:0; font-size:13px; font-weight:700; color:#0f172a;">M/s. AMTECH SYSTEMS</p>
      <p style="margin:4px 0 0; font-size:12px; color:#94a3b8;">No.41, South Usman Road, T.Nagar, Chennai - 600017</p>
      <p style="margin:4px 0 0; font-size:11px; color:#cbd5e1;">Premium Washroom Solutions • ISI Certified</p>
    </div>
  </div>
</body>
</html>
`;

async function enquiryRoutes(fastify, options) {

  // POST - Submit enquiry + send emails
  fastify.post("/", async (request, reply) => {
    const { name, email, phone, company, message, productId, productName, productModel } = request.body;

    if (!name || !email || !phone) {
      return reply.status(400).send({ message: "Name, email and phone are required." });
    }

    // Save to database
    const enquiry = await Enquiry.create({
      name, email, phone,
      company:      company || "",
      message:      message || "",
      productId:    productId || null,
      productName:  productName || "",
      productModel: productModel || "",
    });

    // Send emails (non-blocking - don't fail if email fails)
    try {
      const emailData = { name, email, phone, company, message, productName, productModel };

      // Email to owner
      await transporter.sendMail({
        from: `"AMTECH Website" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        subject: `🔔 New Enquiry: ${productName} from ${name}`,
        html: getOwnerEmailHTML(emailData),
      });

      // Confirmation email to customer (only if they provided email)
      if (email) {
        await transporter.sendMail({
          from: `"M/s. AMTECH SYSTEMS" <${process.env.EMAIL_USER}>`,
          to: email,
          subject: `✅ Enquiry Received - ${productName} | AMTECH SYSTEMS`,
          html: getCustomerEmailHTML(emailData),
        });
      }

      console.log(`✅ Emails sent for enquiry: ${name} - ${productName}`);
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError.message);
      // Don't fail the request if email fails - enquiry is saved in DB
    }

    return reply.status(201).send({ message: "Enquiry submitted successfully.", enquiry });
  });

  // GET all enquiries (admin only)
  fastify.get("/", async (request, reply) => {
    const enquiries = await Enquiry.findAll({ order: [["createdAt", "DESC"]] });
    return reply.send({ enquiries });
  });

  // GET single enquiry
  fastify.get("/:id", { preHandler: [protect, authorize("admin")] }, async (request, reply) => {
    const enquiry = await Enquiry.findByPk(request.params.id);
    if (!enquiry) return reply.status(404).send({ message: "Enquiry not found." });
    return reply.send({ enquiry });
  });

  // PATCH status
  fastify.patch("/:id/status", { preHandler: [protect, authorize("admin")] }, async (request, reply) => {
    const enquiry = await Enquiry.findByPk(request.params.id);
    if (!enquiry) return reply.status(404).send({ message: "Enquiry not found." });
    await enquiry.update({ status: request.body.status });
    return reply.send({ message: "Status updated.", enquiry });
  });

  // DELETE enquiry
  fastify.delete("/:id", { preHandler: [protect, authorize("admin")] }, async (request, reply) => {
    const enquiry = await Enquiry.findByPk(request.params.id);
    if (!enquiry) return reply.status(404).send({ message: "Enquiry not found." });
    await enquiry.destroy();
    return reply.send({ message: "Enquiry deleted." });
  });
}

module.exports = enquiryRoutes;