import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongodb";
import User from "../../../../models/User";
import OTP from "../../../../models/OTP";

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    await connectToDatabase();

    const validOtp = await OTP.findOne({ email, otp });
    if (!validOtp) {
      return NextResponse.json({ error: "Invalid or expired OTP code" }, { status: 400 });
    }

    // Mark user as verified
    await User.updateOne({ email }, { isVerified: true });
    await OTP.deleteMany({ email });

    return NextResponse.json({ message: "Account verified successfully!" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}