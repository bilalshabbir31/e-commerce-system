import Prisma from "../config/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const registerUser = async (name: string, email: string, password: string) => {
  try {
    const existingUser = await Prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return { status: 400, data: { message: "User already exists" } };
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await Prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    });

    return { status: 201, data: { message: "User created successfully" } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const loginUser = async (email: string, password: string) => {
  try {
    const existingUser = await Prisma.user.findUnique({ where: { email } });
    if (!existingUser) {
      return { status: 404, data: { message: "User not found" } }
    }

    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordValid) {
      return { status: 401, data: { message: "Password Incorrect" } }
    }

    // generate token
    const token = jwt.sign(
      {
        user: {
          name: existingUser.name,
          email: existingUser.email,
          id: existingUser.id,
          role: existingUser.role
        }
      },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );
    return { status: 200, data: { message: 'Login successful', token } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const authService = { registerUser, loginUser };

export default authService;