export const getOtpHtml = ({ email, OTP }) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>Verification Code</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

    html, body { margin: 0; padding: 0; }
    body {
      background: #F0F2FF;
      color: #0F0F23;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    table { border-collapse: collapse; }
    img {
      border: 0; line-height: 100%; outline: none;
      text-decoration: none; display: block;
      max-width: 100%; height: auto;
    }

    .wrapper {
      width: 100%;
      background: linear-gradient(135deg, #F0F2FF 0%, #E8EDFF 50%, #EEF2FF 100%);
    }
    .container {
      width: 560px;
      max-width: 560px;
      background: #FFFFFF;
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid rgba(99, 102, 241, 0.12);
      box-shadow:
        0 0 0 1px rgba(99,102,241,0.06),
        0 4px 6px -1px rgba(99,102,241,0.08),
        0 20px 40px -8px rgba(79,70,229,0.12);
    }
    .p-outer { padding: 36px 20px; }
    .p-body  { padding: 40px 44px 36px 44px; }

    /* ── Header with gradient ── */
    .header {
      padding: 22px 44px;
      background: linear-gradient(135deg,
        #09090b 0%,
        #1d4ed8 55%,
        rgba(165,180,252,0.6) 100%
      );
      position: relative;
      overflow: hidden;
    }
    /* subtle noise/shine overlay */
    .header::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 60%);
      pointer-events: none;
    }
    .brand-wrap {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      position: relative;
      z-index: 1;
    }
    .brand-icon {
      width: 28px;
      height: 28px;
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.25);
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .brand-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      background: #a5f3fc;
      border-radius: 50%;
      box-shadow: 0 0 8px rgba(165,243,252,0.8);
    }
    .brand {
      color: #FFFFFF;
      font-weight: 700;
      font-size: 15px;
      letter-spacing: 0.1px;
      text-decoration: none;
    }

    /* ── Chip ── */
    .chip {
      display: inline-block;
      background: linear-gradient(135deg, #EEF2FF, #E0E7FF);
      color: #4338CA;
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: 100px;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      padding: 4px 12px;
      margin: 0 0 20px 0;
    }

    .title {
      margin: 0 0 12px 0;
      font-size: 24px;
      line-height: 1.25;
      color: #0F0F23;
      font-weight: 700;
      letter-spacing: -0.5px;
    }
    .text {
      margin: 0 0 28px 0;
      font-size: 14.5px;
      line-height: 1.7;
      color: #52526E;
    }
    .muted {
      color: #8B8BA7;
      font-size: 13px;
      line-height: 1.6;
      margin: 0 0 8px 0;
    }

    /* ── OTP block ── */
    .otp-wrap {
      margin: 0 0 28px 0;
      background: linear-gradient(135deg, #F8F9FF 0%, #F0F4FF 100%);
      border: 1px solid rgba(99,102,241,0.15);
      border-radius: 14px;
      padding: 28px 24px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .otp-wrap::before {
      content: '';
      position: absolute;
      top: -1px; left: 50%; transform: translateX(-50%);
      width: 60%; height: 2px;
      background: linear-gradient(90deg, transparent, #6366F1, transparent);
      border-radius: 1px;
    }
    .otp-label {
      display: block;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #A5A5C0;
      margin-bottom: 14px;
    }
    .otp {
      display: inline-block;
      font-family: 'JetBrains Mono', 'Courier New', monospace;
      font-size: 38px;
      letter-spacing: 14px;
      font-weight: 600;
      color: #1E1B4B;
      padding-left: 14px;
    }
    .otp-expiry {
      display: block;
      margin-top: 12px;
      font-size: 12px;
      color: #A5A5C0;
    }
    .otp-expiry strong { color: #6366F1; font-weight: 600; }

    /* ── Divider ── */
    .divider {
      border: none;
      border-top: 1px solid #F0F0F8;
      margin: 24px 0;
    }

    /* ── Footer ── */
    .footer {
      background: linear-gradient(135deg, #FAFAFE 0%, #F5F6FF 100%);
      border-top: 1px solid rgba(99,102,241,0.08);
      text-align: center;
      color: #A5A5C0;
      font-size: 12px;
      line-height: 1.6;
      padding: 20px 44px;
    }

    @media only screen and (max-width: 600px) {
      .container { width: 100% !important; border-radius: 0 !important; }
      .p-body { padding: 28px 24px 24px 24px !important; }
      .otp { font-size: 28px !important; letter-spacing: 8px !important; }
    }
  </style>
</head>
<body>
  <table role="presentation" class="wrapper" width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center" class="p-outer">
        <table role="presentation" class="container" border="0" cellspacing="0" cellpadding="0" width="560">

          <!-- Header -->
          <tr>
            <td class="header">
                <span class="brand-dot"></span>
                <span class="brand">Authentication App</span>
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="p-body">
              <div class="chip">Verification Code</div>
              <h1 class="title">Verify your email</h1>
              <p class="text">
                We received a sign-in request for <strong>${email}</strong>. Use the code below to complete your sign-in.
              </p>

              <!-- OTP -->
              <div class="otp-wrap">
                <span class="otp-label">Your one-time code</span>
                <div class="otp">${OTP}</div>
                <span class="otp-expiry">Expires in <strong>5 minutes</strong></span>
              </div>

              <hr class="divider" />

              <p class="muted">Didn't request this? You can safely ignore this email — no action is needed.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              © 2025 Authentication App. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  return html;
};

export const getVerifyEmailHtml = ({ email, token }) => {
  const appName = process.env.APP_NAME || 'Authentication App';
  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const verifyUrl = `${baseUrl.replace(/\/+$/, '')}/token/${encodeURIComponent(token)}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${appName} — Verify Your Account</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

    html, body { margin: 0; padding: 0; }
    body {
      background: #F0F2FF;
      color: #0F0F23;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    table { border-collapse: collapse; }
    img {
      border: 0; line-height: 100%; outline: none;
      text-decoration: none; display: block;
      max-width: 100%; height: auto;
    }

    .wrapper {
      width: 100%;
      background: linear-gradient(135deg, #F0F2FF 0%, #E8EDFF 50%, #EEF2FF 100%);
    }
    .container {
      width: 560px;
      max-width: 560px;
      background: #FFFFFF;
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid rgba(99, 102, 241, 0.12);
      box-shadow:
        0 0 0 1px rgba(99,102,241,0.06),
        0 4px 6px -1px rgba(99,102,241,0.08),
        0 20px 40px -8px rgba(79,70,229,0.12);
    }
    .p-outer { padding: 36px 20px; }
    .p-body  { padding: 40px 44px 36px 44px; }

    /* ── Header with gradient ── */
    .header {
      padding: 22px 44px;
      background: linear-gradient(135deg,
        #09090b 0%,
        #1d4ed8 55%,
        rgba(165,180,252,0.6) 100%
      );
      position: relative;
      overflow: hidden;
    }
    .header::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 60%);
      pointer-events: none;
    }

    .brand-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      background: #a5f3fc;
      border-radius: 50%;
      box-shadow: 0 0 8px rgba(165,243,252,0.8);
    }
    .brand {
      color: #FFFFFF;
      font-weight: 700;
      font-size: 15px;
      letter-spacing: 0.1px;
      text-decoration: none;
      margin-left: 4px;
    }

    /* ── Chip ── */
    .chip {
      display: inline-block;
      background: linear-gradient(135deg, #EEF2FF, #E0E7FF);
      color: #4338CA;
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: 100px;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      padding: 4px 12px;
      margin: 0 0 20px 0;
    }

    .title {
      margin: 0 0 12px 0;
      font-size: 24px;
      line-height: 1.25;
      color: #0F0F23;
      font-weight: 700;
      letter-spacing: -0.5px;
    }
    .text {
      margin: 0 0 28px 0;
      font-size: 14.5px;
      line-height: 1.7;
      color: #52526E;
    }
    .muted {
      color: #8B8BA7;
      font-size: 13px;
      line-height: 1.6;
      margin: 0 0 8px 0;
    }

    /* ── CTA Button ── */
    .btn-wrap { margin: 0 0 24px 0; }
    .btn {
      display: inline-block;
      background: linear-gradient(135deg, #1E1B4B 0%, #3730A3 50%, #4F46E5 100%);
      color: #FFFFFF !important;
      text-decoration: none;
      padding: 14px 28px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 14px;
      letter-spacing: 0.1px;
      box-shadow: 0 4px 14px rgba(79,70,229,0.35);
    }

    /* ── Link fallback ── */
    .link-box {
      background: linear-gradient(135deg, #F8F9FF 0%, #F0F4FF 100%);
      border: 1px solid rgba(99,102,241,0.15);
      border-radius: 10px;
      padding: 14px 18px;
      margin: 0 0 24px 0;
      word-break: break-all;
    }
    .link-box-label {
      display: block;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      color: #A5A5C0;
      margin-bottom: 6px;
    }
    .link {
      color: #4338CA;
      text-decoration: underline;
      font-size: 12.5px;
      word-break: break-all;
    }

    /* ── Divider ── */
    .divider {
      border: none;
      border-top: 1px solid #F0F0F8;
      margin: 24px 0;
    }

    /* ── Footer ── */
    .footer {
      background: linear-gradient(135deg, #FAFAFE 0%, #F5F6FF 100%);
      border-top: 1px solid rgba(99,102,241,0.08);
      text-align: center;
      color: #A5A5C0;
      font-size: 12px;
      line-height: 1.6;
      padding: 20px 44px;
    }

    @media only screen and (max-width: 600px) {
      .container { width: 100% !important; border-radius: 0 !important; }
      .p-body { padding: 28px 24px 24px 24px !important; }
    }
  </style>
</head>
<body>
  <table role="presentation" class="wrapper" width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center" class="p-outer">
        <table role="presentation" class="container" border="0" cellspacing="0" cellpadding="0" width="560">

          <!-- Header -->
          <tr>
            <td class="header">
              <span class="brand-wrap">
                <span class="brand-icon"><span class="brand-dot"></span></span>
                <span class="brand">${appName}</span>
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="p-body">
              <div class="chip">Account Verification</div>
              <h1 class="title">Verify your account</h1>
              <p class="text">
                Thanks for registering with ${appName}. We just need to confirm that <strong>${email}</strong> belongs to you. Click the button below to verify your account.
              </p>

              <!-- Button -->
              <table role="presentation" class="btn-wrap" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <a class="btn" href="${verifyUrl}" target="_blank" rel="noopener">Verify my account &rarr;</a>
                  </td>
                </tr>
              </table>

              <!-- Link fallback -->
              <div class="link-box">
                <span class="link-box-label">Or copy this link</span>
                <a class="link" href="${verifyUrl}" target="_blank" rel="noopener">${verifyUrl}</a>
              </div>

              <hr class="divider" />

              <p class="muted">Didn't create an account? You can safely ignore this email.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              © ${new Date().getFullYear()} ${appName}. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  return html;
};

export const getResetPasswordHtml = ({ email, token }) => {
  const appName = process.env.APP_NAME || 'Authentication App';
  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const resetUrl = `${baseUrl.replace(/\/+$/, '')}/reset-password/${encodeURIComponent(token)}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${appName} — Reset Your Password</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

    html, body { margin: 0; padding: 0; }
    body {
      background: #F0F2FF;
      color: #0F0F23;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    table { border-collapse: collapse; }
    img { border: 0; line-height: 100%; outline: none; text-decoration: none; display: block; max-width: 100%; height: auto; }

    .wrapper { width: 100%; background: linear-gradient(135deg, #F0F2FF 0%, #E8EDFF 50%, #EEF2FF 100%); }
    .container {
      width: 560px; max-width: 560px; background: #FFFFFF;
      border-radius: 20px; overflow: hidden;
      border: 1px solid rgba(99, 102, 241, 0.12);
      box-shadow:
        0 0 0 1px rgba(99,102,241,0.06),
        0 4px 6px -1px rgba(99,102,241,0.08),
        0 20px 40px -8px rgba(79,70,229,0.12);
    }
    .p-outer { padding: 36px 20px; }
    .p-body  { padding: 40px 44px 36px 44px; }

    .header {
      padding: 22px 44px;
      background: linear-gradient(135deg, #09090b 0%, #1d4ed8 55%, rgba(165,180,252,0.6) 100%);
      position: relative; overflow: hidden;
    }
    .header::after {
      content: ''; position: absolute; inset: 0;
      background: radial-gradient(ellipse at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 60%);
      pointer-events: none;
    }
    .brand-wrap { display: inline-flex; align-items: center; gap: 10px; position: relative; z-index: 1; }
    .brand-icon {
      width: 28px; height: 28px;
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.25);
      border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
    }
    .brand-dot {
      display: inline-block; width: 8px; height: 8px;
      background: #a5f3fc; border-radius: 50%;
      box-shadow: 0 0 8px rgba(165,243,252,0.8);
    }
    .brand { color: #FFFFFF; font-weight: 700; font-size: 15px; letter-spacing: 0.1px; text-decoration: none; }

    .chip {
      display: inline-block;
      background: linear-gradient(135deg, #FFF7ED, #FFEDD5);
      color: #C2410C;
      border: 1px solid rgba(234,88,12,0.2);
      border-radius: 100px; font-size: 10.5px; font-weight: 700;
      letter-spacing: 0.8px; text-transform: uppercase;
      padding: 4px 12px; margin: 0 0 20px 0;
    }

    .title { margin: 0 0 12px 0; font-size: 24px; line-height: 1.25; color: #0F0F23; font-weight: 700; letter-spacing: -0.5px; }
    .text  { margin: 0 0 28px 0; font-size: 14.5px; line-height: 1.7; color: #52526E; }
    .muted { color: #8B8BA7; font-size: 13px; line-height: 1.6; margin: 0 0 8px 0; }

    .btn-wrap { margin: 0 0 24px 0; }
    .btn {
      display: inline-block;
      background: linear-gradient(135deg, #7C2D12 0%, #C2410C 50%, #EA580C 100%);
      color: #FFFFFF !important; text-decoration: none;
      padding: 14px 28px; border-radius: 12px;
      font-weight: 700; font-size: 14px; letter-spacing: 0.1px;
      box-shadow: 0 4px 14px rgba(194,65,12,0.35);
    }

    .link-box {
      background: linear-gradient(135deg, #FFF8F5 0%, #FFF3EE 100%);
      border: 1px solid rgba(234,88,12,0.15);
      border-radius: 10px; padding: 14px 18px; margin: 0 0 24px 0; word-break: break-all;
    }
    .link-box-label {
      display: block; font-size: 10.5px; font-weight: 700;
      letter-spacing: 0.8px; text-transform: uppercase;
      color: #A5A5C0; margin-bottom: 6px;
    }
    .link { color: #C2410C; text-decoration: underline; font-size: 12.5px; word-break: break-all; }

    .warning-box {
      background: #FFFBEB;
      border: 1px solid rgba(217,119,6,0.2);
      border-radius: 10px; padding: 14px 18px; margin: 0 0 24px 0;
    }
    .warning-text { font-size: 13px; color: #92400E; line-height: 1.6; margin: 0; }

    .divider { border: none; border-top: 1px solid #F0F0F8; margin: 24px 0; }
    .footer {
      background: linear-gradient(135deg, #FAFAFE 0%, #F5F6FF 100%);
      border-top: 1px solid rgba(99,102,241,0.08);
      text-align: center; color: #A5A5C0; font-size: 12px; line-height: 1.6;
      padding: 20px 44px;
    }

    @media only screen and (max-width: 600px) {
      .container { width: 100% !important; border-radius: 0 !important; }
      .p-body { padding: 28px 24px 24px 24px !important; }
    }
  </style>
</head>
<body>
  <table role="presentation" class="wrapper" width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center" class="p-outer">
        <table role="presentation" class="container" border="0" cellspacing="0" cellpadding="0" width="560">

          <!-- Header -->
          <tr>
            <td class="header">
              <span class="brand-wrap">
                <span class="brand-icon"><span class="brand-dot"></span></span>
                <span class="brand">${appName}</span>
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="p-body">
              <div class="chip">Password Reset</div>
              <h1 class="title">Reset your password</h1>
              <p class="text">
                We received a password reset request for <strong>${email}</strong>.
                Click the button below to choose a new password. This link expires in <strong>5 minutes</strong>.
              </p>

              <table role="presentation" class="btn-wrap" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <a class="btn" href="${resetUrl}" target="_blank" rel="noopener">Reset my password &rarr;</a>
                  </td>
                </tr>
              </table>

              <div class="link-box">
                <span class="link-box-label">Or copy this link</span>
                <a class="link" href="${resetUrl}" target="_blank" rel="noopener">${resetUrl}</a>
              </div>

              <div class="warning-box">
                <p class="warning-text">
                  ⚠️ Didn't request this? Someone may have entered your email by mistake.
                  Your password will <strong>not</strong> change unless you click the link above.
                </p>
              </div>

              <hr class="divider" />

              <p class="muted">For security, this link can only be used once and expires in 5 minutes.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              © ${new Date().getFullYear()} ${appName}. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  return html;
};