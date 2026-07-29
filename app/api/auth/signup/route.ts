import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongodb";
import User from "../../../../models/User";
import OTP from "../../../../models/OTP";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    await connectToDatabase();

    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isVerified) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    // Generate 6-digit OTP
    const generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    // Store or update unverified user
    const hashedPassword = await bcrypt.hash(password, 10);
    
    if (!existingUser) {
      await User.create({ name, email, password: hashedPassword, isVerified: false });
    } else {
      await User.updateOne({ email }, { name, password: hashedPassword });
    }

    // Save OTP to DB
    await OTP.deleteMany({ email }); // Clear previous
    await OTP.create({ email, otp: generatedOTP });

    console.log(`[DEV OTP] Sent to ${email}: ${generatedOTP}`);

    return NextResponse.json({ message: "OTP sent to email", email }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}