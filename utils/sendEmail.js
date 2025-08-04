import nodemailer from 'nodemailer';

/**
 * A utility function to send an email using Nodemailer.
 * This version is configured to work with the 'gmail' service.
 * @param {object} options - An object containing email details.
 * @param {string} options.to - The recipient's email address.
 * @param {string} options.subject - The subject of the email.
 * @param {string} options.html - The HTML content of the email.
 */
export const sendEmail = async (options) => {
  // Ensure that EMAIL_USER and EMAIL_PASS are set in your .env file.
  // For this to work, you may need to enable 'Less secure app access' in your Gmail account
  // or use an 'App Password' if you have 2-Step Verification enabled.
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: options.to,
    subject: options.subject,
    html: options.html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully!');
  } catch (error) {
    console.error('Error sending email:', error);
    // You can choose to throw the error to be handled by the calling function,
    // or just log it. For the welcome email, we just log and continue.
    throw new Error('Failed to send email.');
  }
};
