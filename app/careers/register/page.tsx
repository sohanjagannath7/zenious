"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Loader2, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const jobSeekerSchema = z.object({
    fullName: z.string().min(2, "Full Name is required"),
    email: z.string().email("Invalid email address"),
    mobileNumber: z.string().min(10, "Valid mobile number is required"),
    experience: z.preprocess((val) => Number(val), z.number().min(0, "Experience must be a positive number")),
    keySkills: z.string().min(2, "Please list your key skills"),
    // Resume handled separately or mocked
});

export default function JobSeekerRegister() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [resumeFile, setResumeFile] = useState<File | null>(null);

    const form = useForm({
        resolver: zodResolver(jobSeekerSchema),
    });

    async function onSubmit(data: any) {
        setIsSubmitting(true);
        try {
            // 1. Upload Resume (Mock)
            // In real app: const formData = new FormData(); formData.append('file', resumeFile);
            const resumeUrl = resumeFile ? `https://mock-storage.com/${resumeFile.name}` : "";

            // 2. Submit Data
            const response = await fetch("/api/job-seeker", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...data, resumeUrl }),
            });

            if (!response.ok) throw new Error("Submission failed");

            setIsSuccess(true);
            form.reset();
            setResumeFile(null);
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (isSuccess) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <div className="mb-4 rounded-full bg-green-100 p-4 text-green-600">
                    <UploadCloud className="h-8 w-8" />
                </div>
                <h1 className="mb-2 text-2xl font-bold">Registration Successful!</h1>
                <p className="mb-8 text-muted-foreground">
                    Your profile has been submitted to our database. Our HR team will contact you for relevant opportunities.
                </p>
                <div className="flex gap-4">
                    <button
                        onClick={() => setIsSuccess(false)}
                        className="font-medium text-primary underline"
                    >
                        Register Another
                    </button>
                    <Link href="/" className="font-medium text-primary underline">
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-muted/30">
            <div className="container py-10 max-w-2xl mx-auto px-4">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Job Seeker Registration</h1>
                    <p className="text-muted-foreground">
                        Join our talent network and let the right opportunities find you.
                    </p>
                </div>

                <div className="rounded-xl border bg-card p-8 shadow-sm">
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Full Name</label>
                                <input
                                    className={cn(
                                        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                        form.formState.errors.fullName && "border-red-500"
                                    )}
                                    {...form.register("fullName")}
                                />
                                {form.formState.errors.fullName && (
                                    <p className="text-xs text-red-500">{form.formState.errors.fullName.message as string}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email Address</label>
                                <input
                                    type="email"
                                    className={cn(
                                        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                        form.formState.errors.email && "border-red-500"
                                    )}
                                    {...form.register("email")}
                                />
                                {form.formState.errors.email && (
                                    <p className="text-xs text-red-500">{form.formState.errors.email.message as string}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Mobile Number</label>
                                <input
                                    type="tel"
                                    className={cn(
                                        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                        form.formState.errors.mobileNumber && "border-red-500"
                                    )}
                                    {...form.register("mobileNumber")}
                                />
                                {form.formState.errors.mobileNumber && (
                                    <p className="text-xs text-red-500">{form.formState.errors.mobileNumber.message as string}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Total Experience (Years)</label>
                                <input
                                    type="number"
                                    step="0.5"
                                    className={cn(
                                        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                        form.formState.errors.experience && "border-red-500"
                                    )}
                                    {...form.register("experience")}
                                />
                                {form.formState.errors.experience && (
                                    <p className="text-xs text-red-500">{form.formState.errors.experience.message as string}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Key Skills (Comma separated)</label>
                            <textarea
                                className={cn(
                                    "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    form.formState.errors.keySkills && "border-red-500"
                                )}
                                placeholder="e.g. React, Node.js, Project Management"
                                {...form.register("keySkills")}
                            />
                            {form.formState.errors.keySkills && (
                                <p className="text-xs text-red-500">{form.formState.errors.keySkills.message as string}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Resume (PDF/Doc)</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="file"
                                    id="resume"
                                    accept=".pdf,.doc,.docx"
                                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                                    className="hidden"
                                />
                                <label
                                    htmlFor="resume"
                                    className="flex cursor-pointer items-center justify-center rounded-md border border-dashed border-primary/50 bg-primary/5 px-4 py-8 w-full transition-colors hover:bg-primary/10"
                                >
                                    <div className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground">
                                        <UploadCloud className="h-8 w-8 text-primary" />
                                        <span>{resumeFile ? resumeFile.name : "Click to upload Resume"}</span>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Submitting Application...
                                </>
                            ) : (
                                "Submit Application"
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
