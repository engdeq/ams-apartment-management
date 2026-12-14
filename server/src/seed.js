// Creates the admin user and fills every collection with the same demo data the UI uses.
// Run: npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { MODELS, User } from './models/index.js';
import { RESOURCES } from '../../client/src/config/resources.js';

await mongoose.connect(process.env.MONGO_URI);

await User.deleteMany({});
await User.create({ name: 'Admin', email: 'admin@ams.com', password: await bcrypt.hash('admin123', 10), role: 'Admin' });
console.log('Admin user: admin@ams.com / admin123');

for (const [name, Model] of Object.entries(MODELS)) {
  const seed = RESOURCES[name]?.seed || [];
  await Model.deleteMany({});
  if (seed.length) await Model.insertMany(seed);
  console.log(`${name}: ${seed.length}`);
}

await mongoose.disconnect();
console.log('Done ✔');
