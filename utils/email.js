const sendEmail = async (options) => {
  const payload = {
    from: process.env.RESEND_FROM_EMAIL || "Pharmonics <onboarding@resend.dev>",
    to: [options.email],
    subject: options.subject,
    ...(options.html ? { html: options.html } : {}),
    ...(options.message ? { text: options.message } : {}),
  };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errorText}`);
  }
};

export default sendEmail;