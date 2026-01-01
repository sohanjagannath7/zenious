import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
    try {
        const applicants = db.read();
        return NextResponse.json(applicants);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch applicants" }, { status: 500 });
    }
}
