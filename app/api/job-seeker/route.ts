import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const jobSeekerSchema = z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    mobileNumber: z.string().min(10),
    experience: z.number().min(0),
    keySkills: z.string().min(2),
    resumeUrl: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const validatedData = jobSeekerSchema.parse(body);

        const jobSeeker = db.addApplicant({
            fullName: validatedData.fullName,
            email: validatedData.email,
            mobileNumber: validatedData.mobileNumber,
            experience: validatedData.experience,
            keySkills: validatedData.keySkills,
            resumeUrl: validatedData.resumeUrl || "",
        });

        return NextResponse.json(jobSeeker, { status: 201 });
    } catch (error) {
        console.error("Error creating job seeker:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
