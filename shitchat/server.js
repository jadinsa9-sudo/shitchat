import express from 'express';
import path from 'node:path';

const app = express();
const port = 3000;

app.use(express.static(path.join(import.meta.dirname, 'public')));

app.post('/', (req, res) => {
  console.log('testing post')
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
