import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
  console.log("sendEmail function called")
  console.log("Request body:", req.body)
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

  console.log("AWS SES client initialized");
  console.log("Using region:", process.env.AWS_REGION);

  const params = {
    Destination: { ToAddresses: [process.env.SES_TO] },
    Message: {
      Body: {
        Text: { Data: `Name: ${name}\nEmail: ${email}\nMessage: ${message}` },
      },
      Subject: { Data: "お問い合わせフォームからのメッセージ" },
    },
    Source: process.env.SES_FROM,
  };

  try {
    console.log("Sending email with params:", params);
    await client.send(new SendEmailCommand(params));
    console.log("Email sent successfully");
    res.status(200).json({ message: "メール送信成功" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "メール送信失敗" });
  }
}
