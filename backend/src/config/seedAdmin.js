import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function ensureDefaultAdmin({
  UserModel = User,
  bcryptHash = bcrypt.hash,
  email = 'admin@medibook.com',
  password = 'Admin@12345',
} = {}) {
  const existingUser = await UserModel.findOne({ email });

  if (existingUser) {
    return { created: false, user: existingUser };
  }

  const hashedPassword = await bcryptHash(password, 10);
  const adminUser = await UserModel.create({
    name: 'System Admin',
    email,
    password: hashedPassword,
    phone: '+0000000000',
    role: 'admin',
  });

  return { created: true, user: adminUser };
}
