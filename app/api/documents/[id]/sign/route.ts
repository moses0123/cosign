import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Document from "@/models/Document";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { recipientEmail, signatures } = await req.json();

    await connectToDatabase();

    const document = await Document.findById(id);
    if (!document) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Update field values with signatures/text
    signatures.forEach((sig: { fieldId: string; value: string }) => {
      const field = document.fields.id(sig.fieldId);
      if (field) {
        field.value = sig.value;
      }
    });

    // Update recipient status
    const recipient = document.recipients.find(
      (r: any) => r.email.toLowerCase() === recipientEmail.toLowerCase()
    );
    if (recipient) {
      recipient.status = "signed";
      recipient.signedAt = new Date();
    }

    // Check if all recipients have signed
    const allSigned = document.recipients.every(
      (r: any) => r.status === "signed"
    );
    if (allSigned) {
      document.status = "completed";
    } else {
      document.status = "in_progress";
    }

    await document.save();

    return NextResponse.json(
      { message: "Document signed successfully!", document },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to submit signature" },
      { status: 500 }
    );
  }
}