const express = require('express');
const app = express();

app.get('/', (req, res) => {
  const q = req.query.q || '';
  
  // CSP dengan style-src unsafe-inline (sangat umum!)
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'none'; form-action 'self'; style-src 'unsafe-inline'; img-src *");
  
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Lab 4 - CSS Exfiltration</title>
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
    .token{background:#f28b82;color:#202124;padding:5px 10px;border-radius:4px;font-weight:bold}
  </style>
</head>
<body>
  <div class="container">
    <h1>Google</h1>
    <form method="GET" action="/">
      <input type="hidden" name="csrf" value="CSRF_TOKEN_ABC123XYZ">
      <div class="search-box">
        <input type="text" name="q" value="${q.replace(/"/g, '&quot;')}" placeholder="Search...">
        <button type="submit">Search</button>
      </div>
    </form>
    
    <div class="info">
      <strong>Lab 4: CSS Attribute Selector Exfiltration</strong><br>
      CSP: <code>style-src 'unsafe-inline'</code> (hampir semua website!)<br>
      Hidden CSRF Token: <span class="token">CSRF_TOKEN_ABC123XYZ</span><br>
      Vulnerability: CSS dapat extract attribute values character by character<br>
      Test: Inject style dengan attribute selector untuk leak token
    </div>
    
    ${q ? `<div class="result">
      <h3>Search Results for:</h3>
      <div style="margin-top:15px;color:#8ab4f8">${q}</div>
    </div>` : ''}
  </div>
</body>
</html>`);
});

app.listen(3004, () => {
  console.log('Lab 4 running on http://localhost:3004');
  console.log('CSP: style-src unsafe-inline (VERY COMMON)');
});