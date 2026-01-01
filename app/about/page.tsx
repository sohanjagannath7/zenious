import { Target, Lightbulb, Heart, Shield } from "lucide-react";

const values = [
    {
        title: "Integrity",
        description: "We conduct our business with the highest standards of professional behavior and ethics.",
        icon: Shield,
    },
    {
        title: "Commitment",
        description: "We are committed to the success of our clients and candidates alike.",
        icon: Heart,
    },
    {
        title: "Excellence",
        description: "We strive for excellence in everything we do, from recruitment to consulting.",
        icon: Target,
    },
    {
        title: "Innovation",
        description: "We embrace new technologies and methodologies to deliver better results.",
        icon: Lightbulb,
    },
];

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-muted py-16 md:py-24">
                <div className="container px-4 md:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">About Us</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Zenious HR Solutions is a dynamic HR consultancy dedicated to delivering end-to-end people management solutions.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20">
                <div className="container px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight mb-6">Our Story</h2>
                            <p className="text-muted-foreground mb-4 leading-relaxed">
                                Zenious HR Solutions was founded with the vision of simplifying HR operations and helping organizations focus on growth while we manage people processes efficiently.
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                We understand that people are the most valuable asset of any organization. Our journey began with a small team of passionate HR professionals who wanted to bridge the gap between talent and opportunity. Today, we are proud to be a trusted partner for businesses across various industries.
                            </p>
                        </div>
                        <div className="bg-muted/50 rounded-2xl h-[400px] flex items-center justify-center p-8">
                            {/* Placeholder for an image */}
                            <div className="text-center text-muted-foreground">
                                <span className="block text-6xl mb-4">🏢</span>
                                <p>Office / Team Image Placeholder</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="container px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
                        <div className="bg-background p-8 rounded-xl shadow-sm border">
                            <h3 className="text-2xl font-bold mb-4 flex items-center justify-center md:justify-start gap-3">
                                <Target className="text-primary h-8 w-8" />
                                Our Mission
                            </h3>
                            <p className="text-muted-foreground">
                                To provide innovative, reliable, and ethical HR solutions that empower organizations to achieve their business objectives through their people.
                            </p>
                        </div>
                        <div className="bg-background p-8 rounded-xl shadow-sm border">
                            <h3 className="text-2xl font-bold mb-4 flex items-center justify-center md:justify-start gap-3">
                                <Lightbulb className="text-primary h-8 w-8" />
                                Our Vision
                            </h3>
                            <p className="text-muted-foreground">
                                To become a trusted HR partner for businesses across industries, known for our commitment to excellence and integrity.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20">
                <div className="container px-4 md:px-8 text-center">
                    <h2 className="text-3xl font-bold tracking-tight mb-12">Our Core Values</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                                    <value.icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
