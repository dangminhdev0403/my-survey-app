import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Email Transporter (Lazy Initialized)
  const getTransporter = () => {
    const user = process.env.MAIL_USER;
    const pass = process.env.MAIL_PASS;
    
    if (!user || !pass) {
      console.warn("MAIL_USER or MAIL_PASS not set. Emails will be logged to console instead.");
      return null;
    }

    return nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass }
    });
  };

  // API Route: Notify Admin about new Upgrade Request
  app.post("/api/notify-upgrade", async (req, res) => {
    const { name, email, phone, packageType, notes, uid } = req.body;
    const adminEmail = "ptb2705@gmail.com";

    const content = `
      CÓ YÊU CẦU NÂNG CẤP MỚI
      -----------------------
      Họ tên: ${name}
      Email: ${email}
      UID: ${uid}
      SĐT: ${phone}
      Gói: ${packageType}
      Ghi chú: ${notes || 'Trống'}
      Thời gian: ${new Date().toLocaleString('vi-VN')}
    `;

    console.log("--- ADMIN NOTIFICATION ---\n", content);

    const transporter = getTransporter();
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"DGNL Master System" <${process.env.MAIL_USER}>`,
          to: adminEmail,
          subject: `[Yêu cầu Nâng cấp] ${name} - ${packageType}`,
          text: content
        });
      } catch (err) {
        console.error("Failed to send email:", err);
      }
    }

    res.json({ success: true });
  });

  // API Route: Notify User about Approval
  app.post("/api/notify-approval", async (req, res) => {
    const { email, name, packageType } = req.body;

    const content = `
      CHÚC MỪNG ${name.toUpperCase()}!
      -----------------------
      Tài khoản của bạn đã được nâng cấp thành công lên gói: ${packageType}.
      Bây giờ bạn đã có thể truy cập toàn bộ tính năng cao cấp của DGNL Master.
      Chúc bạn ôn luyện tốt và đạt kết quả cao!
    `;

    console.log("--- USER NOTIFICATION ---\n", content);

    const transporter = getTransporter();
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"DGNL Master System" <${process.env.MAIL_USER}>`,
          to: email,
          subject: "Tài khoản của bạn đã được nâng cấp!",
          text: content
        });
      } catch (err) {
        console.error("Failed to send email:", err);
      }
    }

    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
