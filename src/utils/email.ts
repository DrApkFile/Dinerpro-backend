import nodemailer, { Transporter } from "nodemailer";
import { capitalizeEachWord } from ".";
import {
  CLIENT_URL,
  EMAIL_ADDRESS,
  EMAIL_PASSWORD,
  EMAIL_USER,
} from "../config";

const APP_NAME = "Pharmanager";

const transporter: Transporter = nodemailer.createTransport({
  //   secure: CONFIG.ENV.EMAIL_SECURE,
  //   host: CONFIG.ENV.EMAIL_HOST,
  //   port: CONFIG.ENV.EMAIL_PORT,
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASSWORD,
  },
} as nodemailer.TransportOptions);

transporter.verify((err, success) => {
  if (err) {
    console.log("Mailing failed to verify.", err);
  } else {
    console.log("Mailing verified", success);
  }
});

/**
 * Central function to send emails
 * @param to Recipient email address
 * @param subject Subject of the email
 * @param html HTML body of the email
 */
const sendEmail = async (to: string, subject: string, html: string) => {
  const mailOptions = {
    from: `${APP_NAME} <${EMAIL_ADDRESS}>`,
    to,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
};

/**
 * Send OTP email for verification
 * @param email Recipient's email address
 * @param otp One-time password
 */
const sendOtpEmail = async (email: string, otp: string) => {
  const subject = "Verify Your Email";
  const html = `
  <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Verify Your Email</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f7f7f7;
        margin: 0;
        padding: 0;
      }
      .email-container {
        max-width: 600px;
        margin: 20px auto;
        background-color: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid #e0e0e0;
      }
      .header {
        background-color: #6a0dad;
        color: #ffffff;
        text-align: center;
        padding: 20px 10px;
      }
      .header img {
        max-width: 150px;
      }
      .content {
        padding: 20px;
        color: #333333;
      }
      .content h1 {
        font-size: 24px;
        color: #6a0dad;
      }
      .content p {
        font-size: 16px;
        line-height: 1.5;
      }
      .otp-code {
        display: block;
        text-align: center;
        margin: 20px 0;
        padding: 10px 20px;
        font-size: 20px;
        font-weight: bold;
        color: #ffffff;
        background-color: #6a0dad;
        border-radius: 5px;
      }
      .footer {
        background-color: #f7f7f7;
        color: #999999;
        text-align: center;
        padding: 10px 20px;
        font-size: 12px;
      }
      .footer a {
        color: #6a0dad;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="header">
        <img src="https://res.cloudinary.com/dpp62zrrn/image/upload/v1734658590/Appmosphere/Media/t30pdgj1tbvczwnda1kp.jpg" alt="${APP_NAME} Logo" />
        <h2>Verify Your Email</h2>
      </div>
      <div class="content">
        <h1>Welcome to ${APP_NAME}!</h1>
        <p>Hi there,</p>
        <p>Your OTP code is:</p>
        <span class="otp-code">${otp}</span>
        <p>
          Please use this code to verify your email address. This code will
          expire in 15 minutes.
        </p>
        <p>If you did not request this, please ignore this email.</p>
        <p>Thank you,<br />The ${APP_NAME} Team</p>
      </div>
      <div class="footer">
        <p>
          &copy; ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.
        </p>
        <p>
          <a href="">Terms of Service</a> |
          <a href="">Privacy Policy</a>
        </p>
      </div>
    </div>
  </body>
</html>  
  `;
  await sendEmail(email, subject, html);
};

/**
 * Send email for forgot password request
 * @param email Recipient's email address
 * @param otp One-time password
 */
const sendForgotPasswordEmail = async (
  email: string,
  fullName: string,
  link: string
) => {
  const subject = "Reset Your Password";
  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Reset Your Password</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0;">
      <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e0e0e0;">
        <div style="background-color: #009fe3; color: #ffffff; text-align: center; padding: 20px 10px;">
          <img src="https://res.cloudinary.com/dvhkxu7sm/image/upload/v1738187595/Layer_1_clgccn.png" alt="${APP_NAME} Logo" style="max-width: 150px;" />
          <h2 style="margin-top: 1rem;">Reset Your Password</h2>
        </div>
        <div style="padding: 20px; color: #333333;">
          <h1 style="font-size: 24px; color: #009fe3;">Forgot Your Password?</h1>
          <p style="font-size: 16px; line-height: 1.5;">Hi ${fullName},</p>
          <p style="font-size: 16px; line-height: 1.5;">
            We received a request to reset your password. You can reset it by clicking the link below:
          </p>
          <a href="${link}" style="display: inline-block; margin: 20px 0; padding: 10px 20px; background-color: #009fe3; color: #ffffff; text-decoration: none; border-radius: 5px; font-size: 16px; text-align: center;">Reset Your Password</a>
          <p style="font-size: 16px; line-height: 1.5;">
            Please note: This link will expire in 5 minutes.
          </p>
          <p style="font-size: 16px; line-height: 1.5;">If you did not request this, please ignore this email.</p>
          <p style="font-size: 16px; line-height: 1.5;">Thank you,<br />The ${APP_NAME} Team</p>
        </div>
        <div style="background-color: #f7f7f7; color: #999999; text-align: center; padding: 10px 20px; font-size: 12px;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.</p>
          <p style="margin: 0;">
            <a href="" style="color: #009fe3; text-decoration: none;">Terms of Service</a> |
            <a href="" style="color: #009fe3; text-decoration: none;">Privacy Policy</a>
          </p>
        </div>
      </div>
    </body>
  </html>`;

  await sendEmail(email, subject, html);
};

const sendProcurementNoticeEmail = async (
  email: string,
  businessName: string,
  invoiceId: string
) => {
  const subject = "You Have Received a Procurement Notice";
  const link = `${CLIENT_URL}/${invoiceId}`;
  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Procurement Notice</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0;">
      <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e0e0e0;">
        <div style="background-color: #009fe3; color: #ffffff; text-align: center; padding: 20px 10px;">
          <img src="https://res.cloudinary.com/dvhkxu7sm/image/upload/v1738187595/Layer_1_clgccn.png" alt="${APP_NAME} Logo" style="max-width: 150px;" />
          <h2 style="margin-top: 1rem;">Procurement Notice</h2>
        </div>
        <div style="padding: 20px; color: #333333;">
          <h1 style="font-size: 24px; color: #009fe3;">You Have Received a Procurement Notice</h1>
          <p style="font-size: 16px; line-height: 1.5;">Dear vendor,</p>
          <p style="font-size: 16px; line-height: 1.5;">
            You have received a procurement notice from <strong>${capitalizeEachWord(
              businessName
            )}</strong>.
          </p>
          <p style="font-size: 16px; line-height: 1.5;">
            To view the notice, click the link below:
          </p>
          <a href="${link}" style="display: inline-block; margin: 20px 0; padding: 10px 20px; background-color: #009fe3; color: #ffffff; text-decoration: none; border-radius: 5px; font-size: 16px; text-align: center;">View Procurement Notice</a>
          <p style="font-size: 16px; line-height: 1.5;">Best regards,</p>
          <p style="font-size: 16px; line-height: 1.5;">The Pharmanager Health Systems Team</p>
        </div>
        <div style="background-color: #f7f7f7; color: #999999; text-align: center; padding: 10px 20px; font-size: 12px;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} Pharmanager Health Systems. All rights reserved.</p>
          <p style="margin: 0;">
            <a href="" style="color: #009fe3; text-decoration: none;">Terms of Service</a> |
            <a href="" style="color: #009fe3; text-decoration: none;">Privacy Policy</a>
          </p>
        </div>
      </div>
    </body>
  </html>`;

  await sendEmail(email, subject, html);
};

const sendPasswordResetSuccessful = async (email: string, fullName: string) => {
  const subject = "Password Reset Successful";
  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Password Reset Successful</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0;">
      <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e0e0e0;">
        <div style="background-color: #009fe3; color: #ffffff; text-align: center; padding: 20px 10px;">
          <img src="https://res.cloudinary.com/dvhkxu7sm/image/upload/v1738187595/Layer_1_clgccn.png" alt="${APP_NAME} Logo" style="max-width: 150px;" />
          <h2 style="margin-top: 1rem;">Password Reset Successful</h2>
        </div>
        <div style="padding: 20px; color: #333333;">
          <h1 style="font-size: 24px; color: #009fe3;">Your Password Has Been Reset</h1>
          <p style="font-size: 16px; line-height: 1.5;">Hi ${
            fullName ? capitalizeEachWord(fullName) : "User"
          },</p>
          <p style="font-size: 16px; line-height: 1.5;">
            We’re happy to inform you that your password has been successfully reset. You can now use your new password to log in and access your account.
          </p>
          <p style="font-size: 16px; line-height: 1.5;">
            If you did not request this change or believe something is wrong, please contact our support team immediately at <a href="mailto:support@${APP_NAME}.com" style="color: #009fe3;">support@${APP_NAME}.com</a>.
          </p>
          <p style="font-size: 16px; line-height: 1.5;">Thank you for choosing ${APP_NAME}!</p>
          <p style="font-size: 16px; line-height: 1.5;">Warm regards,<br />The ${APP_NAME} Team</p>
        </div>
        <div style="background-color: #f7f7f7; color: #999999; text-align: center; padding: 10px 20px; font-size: 12px;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.</p>
          <p style="margin: 0;">
            <a href="" style="color: #009fe3; text-decoration: none;">Terms of Service</a> |
            <a href="" style="color: #009fe3; text-decoration: none;">Privacy Policy</a>
          </p>
        </div>
      </div>
    </body>
  </html>`;

  await sendEmail(email, subject, html);
};
const sendStaffInvitationEmail = async (
  email: string,
  provider_name: string,
  fullName: string = "User",
  invite_link: string
) => {
  const subject = `You Have Been Invited to Join ${provider_name}!`;
  const supportEmail = `support@${provider_name
    .toLowerCase()
    .replace(/\s+/g, "")}.com`;
  const html = `<!DOCTYPE html>
  
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Invitation to Join ${provider_name} as a Staff</title>
  </head>
  <body style="font-family: Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e0e0e0;">
      <div style="background-color: #009fe3; color: #ffffff; text-align: center; padding: 20px 10px;">
        <img src="https://res.cloudinary.com/dvhkxu7sm/image/upload/v1738187595/Layer_1_clgccn.png" alt="${provider_name} Logo" style="max-width: 150px;" />
        <h2 style="margin-top: 1rem;">You Have Been Invited to Join ${provider_name}!</h2>
      </div>
      <div style="padding: 20px; color: #333333;">
        <h1 style="font-size: 24px; color: #009fe3;">Welcome to ${provider_name}</h1>
        <p style="font-size: 16px; line-height: 1.5;">Hi ${fullName},</p>
        <p style="font-size: 16px; line-height: 1.5;">
          We’re excited to inform you that you’ve been invited to join ${provider_name} as a staff member. We believe your skills and experience will be a great addition to our team.
        </p>
        <p style="font-size: 16px; line-height: 1.5;">
          To accept the invitation, please click the link below:
        </p>
        <p style="font-size: 16px; line-height: 1.5;">
          <a href="${invite_link}" style="color: #009fe3; text-decoration: underline;">${invite_link}</a>
        </p>
        <p style="font-size: 16px; line-height: 1.5;">
          If you have any questions or need assistance, feel free to reach out to our support team at <a href="mailto:${supportEmail}" style="color: #009fe3;">${supportEmail}</a>.
        </p>
        <p style="font-size: 16px; line-height: 1.5;">Thank you for considering joining ${provider_name}!</p>
        <p style="font-size: 16px; line-height: 1.5;">Best regards,<br />The ${provider_name} Team</p>
      </div>
      <div style="background-color: #f7f7f7; color: #999999; text-align: center; padding: 10px 20px; font-size: 12px;">
        <p style="margin: 0;">&copy; ${new Date().getFullYear()} ${provider_name}. All rights reserved.</p>
        <p style="margin: 0;">
          <a href="" style="color: #009fe3; text-decoration: none;">Terms of Service</a> |
          <a href="" style="color: #009fe3; text-decoration: none;">Privacy Policy</a>
        </p>
      </div>
    </div>
  </body>
</html>
`;

  await sendEmail(email, subject, html);
};

/**
 * Send email for forgot password request
 * @param email Recipient's email address
 * @param fullName  full name
 */

const sendLoginNotificationEmail = async (email: string, fullName: string) => {
  const loginTime = new Date().toLocaleString();

  const subject = "New Login Detected on Your Account";
  const html = `
  <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Login Notification</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f7f7f7;
        margin: 0;
        padding: 0;
      }
      .email-container {
        max-width: 600px;
        margin: 20px auto;
        background-color: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid #e0e0e0;
      }
      .header {
        background-color: #fff;
        color: #6a0dad;
        text-align: center;
        padding: 20px 10px;
      }
      .header img {
        max-width: 150px;
      }
      .content {
        padding: 20px;
        color: #333333;
      }
      .content h1 {
        font-size: 24px;
        color: #6a0dad;
      }
      .content p {
        font-size: 16px;
        line-height: 1.5;
      }
      .login-details {
        background-color: #f7f7f7;
        padding: 15px;
        border-radius: 5px;
        margin: 20px 0;
      }
      .login-details p {
        margin: 5px 0;
      }
      .footer {
        background-color: #f7f7f7;
        color: #999999;
        text-align: center;
        padding: 10px 20px;
        font-size: 12px;
      }
      .footer a {
        color: #6a0dad;
        text-decoration: none;
      }
      .button {
        display: inline-block;
        margin: 20px 0;
        padding: 10px 20px;
        font-size: 16px;
        color: #ffffff;
        background-color: #6a0dad;
        border-radius: 5px;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="header">
        <img src="https://res.cloudinary.com/dpp62zrrn/image/upload/v1734658590/Appmosphere/Media/t30pdgj1tbvczwnda1kp.jpg" alt="${APP_NAME} Logo" />
        <h2>Login Notification</h2>
      </div>
      <div class="content">
        <h1>New Login Detected</h1>
      <p>Hi ${fullName ? capitalizeEachWord(fullName) : "User"},</p>
        <p>
          We noticed a recent login to your ${APP_NAME} account. If this was you, no further action is required. If you do not recognize this activity, please secure your account immediately.
        </p>
        <div class="login-details">
          <p><strong>Login Time:</strong> ${loginTime}</p>
        </div>
        <p>
          If this wasn't you, please change your password immediately and contact our support team.
        </p>
        <p>Thank you,<br />The ${APP_NAME} Team</p>
      </div>
      <div class="footer">
        <p>
          &copy; ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.
        </p>
        
      </div>
    </div>
  </body>
</html>
  `;
  await sendEmail(email, subject, html);
};

export {
  sendEmail,
  sendForgotPasswordEmail,
  sendLoginNotificationEmail,
  sendOtpEmail,
  sendPasswordResetSuccessful,
  sendStaffInvitationEmail,
  sendProcurementNoticeEmail,
};
