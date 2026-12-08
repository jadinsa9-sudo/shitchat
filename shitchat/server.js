import express from 'express';
import path from 'node:path';

const app = express();
const port = 3000;

app.use(express.static(path.join(import.meta.dirname, 'public')));

app.post('submit', (req, res) => {
  const text = document.getElementsByName(text)
  elem = document.createElement("div");
  elem.innerHTML = text
  document.body.insertBefore(elem,document.body.childNodes[0]);
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
