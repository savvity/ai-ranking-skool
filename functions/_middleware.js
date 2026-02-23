const CORRECT_PASSWORD = 'Negroso';
const COOKIE_NAME = 'ars_auth';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function isAuthenticated(request) {
  const cookie = request.headers.get('Cookie') || '';
  return cookie.split(';').some((c) => c.trim() === `${COOKIE_NAME}=1`);
}

function loginPage(error = false) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>AI Ranking Skool — Access Required</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: #050B14;
      color: #F0EFF4;
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      pointer-events: none;
      opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size: 200px 200px;
    }
    .card {
      background: rgba(13, 24, 38, 0.9);
      border: 1px solid rgba(77, 101, 255, 0.2);
      border-radius: 1.5rem;
      padding: 3rem 2.5rem;
      width: 100%;
      max-width: 400px;
      backdrop-filter: blur(20px);
      box-shadow: 0 40px 80px -20px rgba(0,0,0,0.6), 0 0 60px rgba(77,101,255,0.06);
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      margin-bottom: 2rem;
    }
    .logo-icon {
      width: 2rem;
      height: 2rem;
      border-radius: 0.5rem;
      background: linear-gradient(135deg, #4d65ff, #00D084);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.875rem;
      font-weight: 900;
      color: white;
    }
    .logo-text {
      font-weight: 700;
      font-size: 0.875rem;
      letter-spacing: -0.02em;
    }
    .logo-text span { color: #4d65ff; }
    h1 {
      font-size: 1.5rem;
      font-weight: 900;
      letter-spacing: -0.03em;
      margin-bottom: 0.5rem;
    }
    p {
      font-size: 0.875rem;
      color: #8892a4;
      margin-bottom: 2rem;
      line-height: 1.6;
    }
    label {
      display: block;
      font-size: 0.75rem;
      font-weight: 600;
      color: #8892a4;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.5rem;
    }
    input[type="password"] {
      width: 100%;
      padding: 0.875rem 1rem;
      border-radius: 0.75rem;
      border: 1px solid rgba(77,101,255,0.2);
      background: rgba(5,11,20,0.8);
      color: #F0EFF4;
      font-family: 'Inter', sans-serif;
      font-size: 0.9375rem;
      outline: none;
      transition: border-color 0.2s;
      margin-bottom: 1rem;
    }
    input[type="password"]:focus { border-color: rgba(77,101,255,0.6); }
    .error-msg {
      font-size: 0.8125rem;
      color: #ff6b6b;
      margin-bottom: 1rem;
      padding: 0.75rem 1rem;
      border-radius: 0.625rem;
      background: rgba(255,107,107,0.08);
      border: 1px solid rgba(255,107,107,0.2);
      display: ${error ? 'block' : 'none'};
    }
    button {
      width: 100%;
      padding: 0.9375rem;
      border-radius: 0.875rem;
      border: none;
      background: linear-gradient(135deg, #4d65ff, #00D084);
      color: white;
      font-family: 'Inter', sans-serif;
      font-size: 0.9375rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      letter-spacing: -0.01em;
    }
    button:hover {
      transform: scale(1.02);
      box-shadow: 0 0 30px rgba(77,101,255,0.3);
    }
    button:active { transform: scale(0.99); }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">
      <div class="logo-icon">A</div>
      <span class="logo-text">AI Ranking <span>Skool</span></span>
    </div>
    <h1>Access Required</h1>
    <p>This site is password protected. Enter your password to continue.</p>
    <form method="POST" action="/_auth/login">
      <label for="password">Password</label>
      <div class="error-msg">Incorrect password. Please try again.</div>
      <input type="password" id="password" name="password" placeholder="Enter password" autofocus autocomplete="current-password" required />
      <button type="submit">Enter Site</button>
    </form>
  </div>
</body>
</html>`;
}

export async function onRequest({ request, next }) {
  const url = new URL(request.url);

  // Handle login POST
  if (url.pathname === '/_auth/login' && request.method === 'POST') {
    const formData = await request.formData();
    const password = formData.get('password') || '';

    if (password === CORRECT_PASSWORD) {
      const headers = new Headers();
      headers.set('Location', '/');
      headers.set(
        'Set-Cookie',
        `${COOKIE_NAME}=1; Path=/; HttpOnly; SameSite=Strict; Max-Age=${COOKIE_MAX_AGE}`
      );
      return new Response(null, { status: 302, headers });
    }

    // Wrong password — show login page with error
    return new Response(loginPage(true), {
      status: 401,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  // Skip auth check for the login POST endpoint path itself
  if (url.pathname === '/_auth/login') {
    return next();
  }

  // Check auth cookie
  if (isAuthenticated(request)) {
    return next();
  }

  // Not authenticated — show login page
  return new Response(loginPage(false), {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
