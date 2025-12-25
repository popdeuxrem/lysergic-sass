export const WelcomeEmail = (userName: string, planName: string) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { background-color: #030303; color: #ffffff; font-family: 'Inter', sans-serif; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; border: 1px solid #1a1a1a; }
    .logo { color: #6366f1; font-weight: bold; letter-spacing: -0.05em; font-size: 20px; text-transform: uppercase; }
    .header { font-size: 32px; font-weight: 800; line-height: 1.2; margin-top: 40px; }
    .highlight { color: #6366f1; }
    .status-box { background: #0a0a0a; border: 1px solid #1a1a1a; padding: 20px; border-radius: 12px; margin: 30px 0; font-family: monospace; }
    .btn { background: #ffffff; color: #000000; padding: 16px 32px; border-radius: 100px; text-decoration: none; font-weight: bold; display: inline-block; margin-top: 20px; }
    .footer { font-size: 10px; color: #525252; margin-top: 60px; text-transform: uppercase; letter-spacing: 0.2em; }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">LYSERGIC<span style="color:white">SYSTEMS</span></div>
    
    <div class="header">
      Node Provisioned: <br/>
      <span class="highlight">${planName.toUpperCase()}</span>
    </div>
    
    <p style="color: #a3a3a3; font-size: 16px; line-height: 1.6;">
      Greetings, ${userName}. Your dedicated neural infrastructure has been initialized. Connection handshake verified on US-EAST-1.
    </p>
    
    <div class="status-box">
      <div style="color: #6366f1;">&gt; INITIALIZING_CREDENTIALS...</div>
      <div style="color: #525252;">&gt; [AUTH]: KEY_GENERATED</div>
      <div style="color: #525252;">&gt; [NODE]: PROVISIONING_COMPLETE</div>
      <div style="color: #525252;">&gt; [REGION]: OPTIMIZED</div>
    </div>
    
    <a href="https://lysergic.systems/admin" class="btn">Enter Mission Control</a>
    
    <div class="footer">
      SECURE CHANNEL // AES-256-GCM ENCRYPTED // © 2025 LYSERGIC SYSTEMS
    </div>
  </div>
</body>
</html>
`;
