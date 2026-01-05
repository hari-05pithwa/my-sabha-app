import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Attendance from "@/models/Attendance";

// GET: Fetch attendance for a specific date
// Usage: /api/attendance?date=2024-05-19
export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const dateStr = searchParams.get("date");

    if (!dateStr) {
      return NextResponse.json({ success: false, message: "Date is required" }, { status: 400 });
    }

    // Create a start and end of the day to ensure we find the record regardless of time
    const queryDate = new Date(dateStr);
    queryDate.setHours(0, 0, 0, 0);

    const record = await Attendance.findOne({ date: queryDate }).populate("records.balakId");

    return NextResponse.json({ success: true, data: record });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Save or Update attendance
export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const { date, records, sabhaLabel } = body;

    if (!date || !records) {
      return NextResponse.json({ success: false, message: "Missing data" }, { status: 400 });
    }

    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    // Create a month label for easier reporting later (e.g., "January-2026")
    const monthLabel = attendanceDate.toLocaleString('default', { month: 'long', year: 'numeric' });

    // UPSERT: Update if exists, otherwise create new
    const updatedAttendance = await Attendance.findOneAndUpdate(
      { date: attendanceDate },
      { 
        date: attendanceDate,
        month: monthLabel,
        sabhaLabel: sabhaLabel || "Regular Sabha",
        records: records 
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ 
      success: true, 
      message: "Attendance synced successfully", 
      data: updatedAttendance 
    });
  } catch (error) {
    console.error("Attendance API Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}