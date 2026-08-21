"use server";

import bcrypt from "bcryptjs";

import { connectToDatabase } from "@/lib/mongodb";
import {
  registerSchema,
  type RegisterInput,
} from "@/lib/validations/auth";

import User from "@/models/User";

export type RegisterState = {
  success: boolean;
  message: string;
};

export async function registerUser(
  input: RegisterInput
): Promise<RegisterState> {
  try {
    const validatedData = registerSchema.parse(input);

    await connectToDatabase();

    const existingUser = await User.findOne({
      email: validatedData.email,
    });

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists",
      };
    }

    const hashedPassword = await bcrypt.hash(
      validatedData.password,
      12
    );

    await User.create({
      name: validatedData.name,
      email: validatedData.email,
      password: hashedPassword,
      role: validatedData.role,
      provider: "credentials",
    });

    return {
      success: true,
      message: "Account created successfully",
    };
  } catch (error) {
    console.error("Registration error:", error);

    return {
      success: false,
      message: "Something went wrong while creating your account",
    };
  }
}