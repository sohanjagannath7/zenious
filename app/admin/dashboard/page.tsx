"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Search, FileText, User, Mail, Phone, Briefcase } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Applicant {
    id: string;
    fullName: string;
    email: string;
    mobileNumber: string;
    experience: number;
    keySkills: string;
    resumeUrl: string;
    status: string;
    createdAt: string;
}

export default function AdminDashboard() {
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();

    useEffect(() => {
        // Simple auth check
        const session = document.cookie.includes("admin_session=true");
        if (!session) {
            router.push("/admin/login");
            return;
        }

        fetchApplicants();
    }, [router]);

    const fetchApplicants = async () => {
        try {
            const res = await fetch("/api/admin/applicants");
            if (res.ok) {
                const data = await res.json();
                setApplicants(data);
            }
        } catch (error) {
            console.error("Failed to fetch applicants");
        } finally {
            setIsLoading(false);
        }
    };

    const filteredApplicants = applicants.filter(
        (app) =>
            app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.keySkills.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleLogout = () => {
        document.cookie = "admin_session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
        router.push("/admin/login");
    };

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center">Loading Dashboard...</div>;
    }

    return (
        <div className="min-h-screen bg-muted/20">
            <header className="sticky top-0 z-10 border-b bg-background px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <span>Zenious Admin</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground hidden md:inline-block">Welcome, Admin</span>
                    <button
                        onClick={handleLogout}
                        className="text-sm font-medium text-red-600 hover:underline"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <main className="container p-6 mx-auto">
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h1 className="text-3xl font-bold tracking-tight">Job Applications</h1>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search by name or skills..."
                            className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="rounded-md border bg-card">
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Candidate</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Contact</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Experience</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Skills</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Resume</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {filteredApplicants.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="h-24 text-center text-muted-foreground">
                                            No applicants found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredApplicants.map((applicant) => (
                                        <tr key={applicant.id} className="border-b transition-colors hover:bg-muted/50">
                                            <td className="p-4 align-middle">
                                                <div className="font-semibold">{applicant.fullName}</div>
                                                <div className="text-xs text-muted-foreground">{new Date(applicant.createdAt).toLocaleDateString()}</div>
                                            </td>
                                            <td className="p-4 align-middle">
                                                <div className="flex items-center gap-2 text-xs">
                                                    <Mail className="h-3 w-3" /> {applicant.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs mt-1">
                                                    <Phone className="h-3 w-3" /> {applicant.mobileNumber}
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle">
                                                <div className="flex items-center gap-2">
                                                    <Briefcase className="h-3 w-3" /> {applicant.experience} Years
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle max-w-[200px] truncate" title={applicant.keySkills}>
                                                {applicant.keySkills}
                                            </td>
                                            <td className="p-4 align-middle">
                                                <span className={cn(
                                                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                                                    applicant.status === 'NEW' ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                                                )}>
                                                    {applicant.status}
                                                </span>
                                            </td>
                                            <td className="p-4 align-middle">
                                                {applicant.resumeUrl ? (
                                                    <a
                                                        href={applicant.resumeUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9"
                                                    >
                                                        <Download className="h-4 w-4" />
                                                    </a>
                                                ) : (
                                                    <span className="text-muted-foreground">-</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
