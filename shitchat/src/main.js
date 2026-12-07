import express from 'express'
import path from 'path';

const app = express();
const port = 3000;

app.use('/static', express.static(path.join(import.meta.dirname, 'shitchat')));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

//this is hell to do while I am also doing bun...
