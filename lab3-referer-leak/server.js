const express = require('express');
const app = express();

app.get('/', (req, res) => {
  const q = req.query.q || '';
  const secret = req.query.secret || 'NO_SECRET';
  
  // CSP dengan form-action, tapi vulnerable ke referer leak
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'none'; form-action 'self'; img-src *");
  
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Lab 3 - Referer Leak</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;background:#202124;color:#e8eaed}
    .container{text-align:center;width:90%;max-width:600px}
    h1{font-size:90px;margin-bottom:20px;color:#fff}
    .search-box{display:flex;border:1px solid #5f6368;border-radius:24px;background:#303134;padding:5px 15px;margin:20px 0}
    input{flex:1;background:none;border:none;color:#e8eaed;font-size:16px;outline:none;padding:10px}
    button{background:#303134;border:1px solid #5f6368;border-radius:4px;color:#e8eaed;padding:10px 20px;cursor:pointer;font-size:14px}
    button:hover{border-color:#8ab4f8}
    .info{background:#303134;padding:20px;border-radius:8px;margin-top:20px;text-align:left;font-size:13px;color:#9aa0a6}
    .result{margin-top:30px;padding:20px;background:#303134;border-radius:8px;position:relative}
    code{background:#3c4043;padding:2px 6px;border-radius:4px;color:#8ab4f8}
    .secret{background:#8ab4f8;color:#202124;padding:10px;border-radius:4px;margin:10px 0;font-weight:bold}
  </style>
</head>
<body>
  <div class="container">
    <h1>Google</h1>
    <form method="GET" action="/">
      <div class="search-box">
        <input type="text" name="q" value="${q.replace(/"/g, '&quot;')}" placeholder="Search...">
        <button type="submit">Search</button>
      </div>
    </form>
    
    <div class="info">
      <strong>Lab 3: Referer Leakage (PALING BERBAHAYA)</strong><br>
      CSP: <code>default-src 'self'; script-src 'none'; form-action 'self'; img-src *</code><br>
      Vulnerability: img-src mengizinkan external domain + referrerpolicy<br>
      Current URL contains secret: <span class="secret">${secret}</span><br>
      Test: Inject img tag dengan referrerpolicy='unsafe-url'
    </div>
    
    ${q ? `<div class="result">
      <h3>Search Results for:</h3>
      <div style="margin-top:15px;color:#8ab4f8">${q}</div>
    </div>` : ''}
  </div>
</body>
</html>`);
});

app.listen(3003, () => {
  console.log('Lab 3 running on http://localhost:3003');
  console.log('CSP: default-src self; script-src none; form-action self; img-src *');
  console.log('Try: http://localhost:3003?secret=ADMIN_TOKEN_12345');
});