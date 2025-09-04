import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const client = new SESClient({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    });

    const params = {
      Source: process.env.CONTACT_FORM_FROM,
      Destination: {
        ToAddresses: [process.env.CONTACT_FORM_TO],
      },
      Message: {
        Subject: { Data: `お問い合わせ from ${name}` },
        Body: {
          Text: { Data: `名前: ${name}\nメール: ${email}\n\n${message}` },
        },
      },
    };

    await client.send(new SendEmailCommand(params));
    res.status(200).json({ message: "メール送信に成功しました！" });
  } catch (error) {
    console.error("SES error:", error);
    res.status(500).json({ message: "メール送信に失敗しました。" });
  }
}
