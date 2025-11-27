import nodemailer from 'nodemailer';

const EMAIL_CONFIG = {
  service: 'qq',
  auth: {
    user: '2315766973@qq.com',
    pass: 'gkvoxbeffnxmeaaa'
  }
};

const transporter = nodemailer.createTransport(EMAIL_CONFIG);

export async function sendVerificationCode(email: string, code: string, locale: string = 'zh') {
  const subject = locale === 'zh' 
    ? '【瀛州纪】您的验证码' 
    : '[Yingzhou] Your Verification Code';
  
  const html = locale === 'zh'
    ? `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">瀛州纪开发者社区</h2>
        <p>您的验证码是：</p>
        <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; font-size: 24px; font-weight: bold; text-align: center; letter-spacing: 5px;">
          ${code}
        </div>
        <p style="color: #666; margin-top: 20px;">验证码有效期为5分钟，请勿泄露给他人。</p>
        <p style="color: #999; font-size: 12px; margin-top: 30px;">如果这不是您的操作，请忽略此邮件。</p>
      </div>
    `
    : `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Yingzhou Developer Community</h2>
        <p>Your verification code is:</p>
        <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; font-size: 24px; font-weight: bold; text-align: center; letter-spacing: 5px;">
          ${code}
        </div>
        <p style="color: #666; margin-top: 20px;">This code is valid for 5 minutes. Do not share with others.</p>
        <p style="color: #999; font-size: 12px; margin-top: 30px;">If you didn't request this, please ignore this email.</p>
      </div>
    `;

  await transporter.sendMail({
    from: EMAIL_CONFIG.auth.user,
    to: email,
    subject,
    html
  });
}
