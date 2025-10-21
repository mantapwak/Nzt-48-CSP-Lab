const express = require('express');
const app = express();

app.get('/', (req, res) => {
  const q = req.query.q || '';
  
  // CSP dengan form-action none, tapi anchor tag tidak bisa di-block!
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'none'; form-action 'none'; style-src 'unsafe-inline'");
  
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Lab 5 - Anchor Redirect</title>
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
    .warning{background:#f28b82;color:#202124;padding:10px;border-radius:4px;margin:10px 0;font-weight:bold}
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
      <strong>Lab 5: Anchor Tag Redirect (Tidak bisa di-block!)</strong><br>
      CSP: <code>form-action 'none'</code> (form disabled!)<br>
      <div class="warning">⚠️ Anchor tag TIDAK bisa di-block oleh CSP directive apapun!</div>
      Vulnerability: Clickjacking dengan invisible anchor tag<br>
      Test: Inject anchor tag yang menutupi seluruh halaman
    </div>
    
    ${q ? `<div class="result">
      <h3>Search Results for:</h3>
      <div style="margin-top:15px;color:#8ab4f8">${q}</div>
    </div>` : ''}
  </div>
</body>
</html>`);
});

app.listen(3005, () => {
  console.log('Lab 5 running on http://localhost:3005');
  console.log('CSP: form-action none (forms blocked, but NOT anchor tags!)');
});