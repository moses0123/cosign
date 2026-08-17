import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb"; // or use relative path "../../lib/mongodb"
import Document from "@/models/Document"; // or use relative path "../../models/Document"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    await connectToDatabase();

    // Fetch documents created by or involving this user email
    const query = email ? { ownerEmail: email } : {};
    const documents = await Document.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ documents }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch documents" },
      { status: 500 }
    );
  }
}