const sendEmail = async (options) => {
  const payload = {
    sender: {
      name: process.env.SMTP_FROM_NAME || "Pharmonics",
      email: process.env.SMTP_FROM_EMAIL,
    },
    to: [{ email: options.email }],
    subject: options.subject,
    ...(options.html ? { htmlContent: options.html } : {}),
    ...(options.message ? { textContent: options.message } : {}),
  };

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "accept": "application/json",
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Brevo API error (${response.status}): ${errorText}`);
  }
};

export default sendEmail;