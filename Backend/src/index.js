import dotenv from 'dotenv';
import connectDB from './db/index.js';
import app from './app.js';

dotenv.config({
  path: './.env',
});

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Server running successfully on port ${server.address().port}`);
    });
  })
  .catch((err) => {
    console.log('Connection failed, server not responding.');
    console.log(`Error: ${err}`);
  });
