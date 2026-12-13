const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const WWW_DIR = path.join(__dirname, 'www');

app.use(express.static(WWW_DIR));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/privacy-policy.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'privacy-policy.html'));
});

app.use((req, res) => {
  if (req.method === 'GET') {
    return res.sendFile(path.join(WWW_DIR, 'index.html'));
  }
  return res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Brain Challenge server running at http://${HOST}:${PORT}`);
});
