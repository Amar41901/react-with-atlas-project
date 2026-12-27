import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const PORT = process.env.PORT || 5000;

await connectDB();

app.listen(PORT, (error) => {
  if (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
   console.log(`Server running on http://localhost:${PORT}`);
});