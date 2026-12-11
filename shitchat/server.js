import express from 'express';
import path from 'node:path';
import cookieParser from 'cookie-parser';

const app = express();
const port = 3000;
const messageLimit = 50;
let messages = [];

app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded());
app.use(cookieParser());

app.post('/login', (req, res) => {
  console.log("sever", req.body)
  res.cookie('User', req.body.username);
  res.redirect('/');
});

app.post('/', (req, res) => {
  const message = req.body;
  const username = req.cookies.User;

  messages.push({username, message});
  console.log("server", messages);

  res.redirect('/');

    if (messages.length > messageLimit) {
    messages.shift();
  }
});

app.get('/messages', (req, res) => {
  res.json(messages);
})

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
