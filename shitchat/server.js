import express from 'express';
import path from 'node:path';

const app = express();
const port = 3000;
const messageLimit = 5;
let messages = [];

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded());

app.post('/', (req, res) => {
  console.log(req.body)
  messages.push(req.body)
<<<<<<< HEAD
  res.redirect('/');
=======

  if (messages.length > messageLimit) {
    messages.shift();
  }

  res.redirect('/')
>>>>>>> b10a7c78d7b38dd1f004a8bcce9d6a9d094b07c1
});

app.get('/messages', (req, res) => {
  res.json(messages);
})

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
