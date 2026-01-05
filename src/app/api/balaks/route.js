import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Balak from "@/models/Balak";

export async function GET() {
  try {
    await dbConnect();
    const balaks = await Balak.find({}).sort({ fullName: 1 });
    return NextResponse.json({ success: true, data: balaks });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    console.log("--- API START: Registering Balak ---");
    await dbConnect();
    
    const body = await req.json();
    console.log("Received Data:", body);

    // Check if phone number exists (ignore if it's the "N/A" placeholder)
    if (body.phoneNumber && !body.phoneNumber.startsWith("N/A")) {
      const existing = await Balak.findOne({ phoneNumber: body.phoneNumber });
      if (existing) {
        return NextResponse.json(
          { success: false, message: "This phone number is already registered." },
          { status: 400 }
        );
      }
    }

    const newBalak = await Balak.create(body);
    console.log("✅ MongoDB Success: Balak Created");
    
    return NextResponse.json({ success: true, data: newBalak }, { status: 201 });
  } catch (error) {
    console.error("❌ MongoDB Error:", error.message);
    return NextResponse.json(
      { success: false, message: "Database error: " + error.message },
      { status: 500 }
    );
  }
}