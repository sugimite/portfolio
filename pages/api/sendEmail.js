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
      region: process.env.AWS_REGION?.trim(),
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID?.trim(),
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY?.trim(),
      },
    });

    const params = {
      Source: process.env.SES_FROM?.trim(),          // SESで検証済みの送信元
      Destination: { ToAddresses: [process.env.SES_TO?.trim()] }, // SESで検証済みの宛先
      Message: {
        Subject: { Data: `お問い合わせ from ${name}` },
        Body: {
          Text: { Data: `名前: ${name}\nメール: ${email}\n\n${message}` },
        },
      },
    };

    console.log("Sending email with params:", params);

    await client.send(new SendEmailCommand(params));

    console.log("Email sent successfully");
    res.status(200).json({ message: "メール送信に成功しました！" });
  } catch (error) {
    console.error("SES error:", error);
    res.status(500).json({ message: "メール送信に失敗しました。" });
  }
}

