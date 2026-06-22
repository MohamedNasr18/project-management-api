import jwt, { SignOptions } from 'jsonwebtoken';
import User, { IUser } from '../models/User.model';
import { RegisterInput, LoginInput } from '../validations/auth.validation';
import { sendError } from '../utils/response';

const generateToken = (user: IUser): string => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET as string,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    } as SignOptions
  );
};

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw { statusCode: 409, message: 'Email already in use' };
  }

  const user = await User.create(data);
  const token = generateToken(user);

  return { user, token };
};

export const loginUser = async (data: LoginInput) => {
  const user = await User.findOne({ email: data.email }).select('+password');
  if (!user) {
    throw { statusCode: 401, message: 'Invalid email or password' };
  }

  const isMatch = await user.comparePassword(data.password);
  if (!isMatch) {
    throw { statusCode: 401, message: 'Invalid email or password' };
  }

  const token = generateToken(user);

  return { user, token };
};