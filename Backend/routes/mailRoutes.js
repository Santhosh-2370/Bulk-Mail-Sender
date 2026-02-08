const express = require("express");
const nodemailer = require("nodemailer");
const Email = require("../models/Email");

const router = express.Router();

router.post("/send", async (req, res) => {
  const { subject, body, recipients } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // true for port 465
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: recipients,
      subject,
      text: body
    });

    await Email.create({
      subject,
      body,
      recipients,
      status: "Sent"
    });

    res.status(200).json({ message: "Emails sent successfully" });
  } catch (error) {
    console.error("Email send error:", error); // <-- added logging
    await Email.create({
      subject,
      body,
      recipients,
      status: "Failed"
    });

    res.status(500).json({ message: "Failed to send emails" });
  }
});

router.get("/history", async (req, res) => {
  const emails = await Email.find().sort({ createdAt: -1 });
  res.json(emails);
});

module.exports = router;