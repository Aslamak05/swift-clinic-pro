import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function ensureDefaultAdmin({
  UserModel = User,
  User = UserModel,
  bcryptHash = bcrypt.hash,
  email = 'admin@medibook.com',
  password = 'Admin@12345',
} = {}) {
  const userModel = UserModel || User;
  const existingUser = await userModel.findOne({ email });

  if (existingUser) {
    return { created: false, user: existingUser };
  }

  const hashedPassword = await bcryptHash(password, 10);
  const adminUser = await userModel.create({
    name: 'System Admin',
    email,
    password: hashedPassword,
    phone: '+0000000000',
    role: 'admin',
  });

  return { created: true, user: adminUser };
}
