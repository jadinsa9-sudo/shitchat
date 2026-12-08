import express from 'express';
import path from 'node:path';

const app = express();
const port = 3000;
let messages = [];

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded());

app.post('/', (req, res) => {
  console.log(req.body)
  res.redirect('/')
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
