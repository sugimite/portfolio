// pages/api/sendEmail.js
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, message } = req.body;

  const client = new SESClient({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  const params = {
    Destination: { ToAddresses: [process.env.CONTACT_EMAIL] },
    Message: {
      Body: {
        Text: { Data: `Name: ${name}\nEmail: ${email}\nMessage: ${message}` },
      },
      Subject: { Data: "お問い合わせフォームからのメッセージ" },
    },
    Source: process.env.CONTACT_EMAIL,
  };

  try {
    await client.send(new SendEmailCommand(params));
    res.status(200).json({ message: "メール送信成功" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "メール送信失敗" });
  }
}
