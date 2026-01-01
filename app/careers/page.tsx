import Link from "next/link";
import { ArrowRight, MapPin, Clock, Briefcase } from "lucide-react";

const jobOpenings = [
    {
        id: 1,
        title: "Senior HR Manager",
        location: "Bangalore, India",
        type: "Full-time",
        department: "Human Resources",
    },
    {
        id: 2,
        title: "IT Recruiter",
        location: "Remote / Hybrid",
        type: "Contract",
        department: "Recruitment",
    },
    {
        id: 3,
        title: "Compliance Officer",
        location: "Mumbai, India",
        type: "Full-time",
        department: "Legal & Compliance",
    },
];

export default function CareersPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-muted/30 py-20 px-4 md:px-8 text-center">
                <div className="container max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight mb-4 sm:text-5xl">
                        Careers at Zenious
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Join a team that values people, growth, and excellence. We connect top talent with great opportunities.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/careers/register"
                            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                        >
                            Join Our Talent Network
                        </Link>
                        <Link
                            href="#openings"
                            className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                        >
                            View Openings
                        </Link>
                    </div>
                </div>
            </section>

            {/* Benefits / Culture Section - Optional placeholder */}

            {/* Current Openings */}
            <section id="openings" className="py-20 container px-4 md:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Current Openings</h2>
                    <p className="text-muted-foreground">Explore opportunities to work with us and our partners.</p>
                </div>

                <div className="grid gap-6 max-w-4xl mx-auto">
                    {jobOpenings.map((job) => (
                        <div key={job.id} className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 rounded-lg border bg-background hover:shadow-md transition-shadow">
                            <div className="mb-4 sm:mb-0">
                                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{job.title}</h3>
                                <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <Briefcase className="h-4 w-4" /> {job.department}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" /> {job.location}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" /> {job.type}
                                    </span>
                                </div>
                            </div>
                            <Link
                                href="/careers/register"
                                className="inline-flex items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-primary/5">
                <div className="container px-4 md:px-8 text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Don't see the right role?</h2>
                    <p className="text-lg text-muted-foreground mb-8">
                        Register with us to get notified when new positions match your profile. We represent top companies across industries.
                    </p>
                    <Link
                        href="/careers/register"
                        className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                    >
                        Register Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
