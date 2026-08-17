import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongodb";
import Document from "../../../../models/Document";

export async function POST(req: Request) {
  try {
    const { title, ownerEmail, pdfData, recipients, fields } = await req.json();

    await connectToDatabase();

    const newDoc = await Document.create({
      title,
      ownerEmail,
      pdfData,
      recipients,
      fields,
      status: "in_progress",
    });

    return NextResponse.json(
      { message: "Document created successfully", document: newDoc },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Document creation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create document" },
      { status: 500 }
    );
  }
}