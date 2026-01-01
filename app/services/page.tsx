import { Users, Briefcase, FileCheck, GraduationCap, TrendingUp, Network, Check } from "lucide-react";

const services = [
    {
        title: "Recruitment & Staffing",
        description: "End-to-end hiring solutions for permanent, contract, and executive roles. We help you find the right fit for your culture and technical needs.",
        icon: Users,
        features: ["Executive Search", "IT & Non-IT Hiring", "Contract Staffing", "RPO Services"],
    },
    {
        title: "HR Consultancy",
        description: "Strategic HR planning to align your workforce with business goals. We assist in policy formulation and organizational structuring.",
        icon: Briefcase,
        features: ["HR Policy Design", "Compliance Audit", "Employee Handbook", "HR Operations Setup"],
    },
    {
        title: "Payroll & Compliance",
        description: "Complete payroll management and statutory compliance services to ensure accuracy and legal adherence.",
        icon: FileCheck,
        features: ["Payroll Processing", "PF & ESI Management", "Taxation (TDS)", "Labor Law Compliance"],
    },
    {
        title: "Training & Development",
        description: "Customized training programs to upskill your workforce and enhance leadership capabilities.",
        icon: GraduationCap,
        features: ["Soft Skills Training", "Leadership Development", "Technical Workshops", "Onboarding Programs"],
    },
    {
        title: "Performance Management",
        description: "Robust appraisal systems and KPI frameworks to drive productivity and employee growth.",
        icon: TrendingUp,
        features: ["KPI Setting", "360-Degree Feedback", "Appraisal Process", "Performance Improvement Plans"],
    },
    {
        title: "Organizational Development",
        description: "Holistic interventions to improve organizational effectiveness and manage change.",
        icon: Network,
        features: ["Change Management", "Culture Building", "Restructuring", "Employee Engagement"],
    },
];

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <section className="bg-muted py-16 md:py-24">
                <div className="container px-4 md:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">Our Services</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Comprehensive HR solutions tailored to meet the unique needs of your business.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="flex flex-col rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <service.icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                <p className="text-muted-foreground mb-6 flex-1">
                                    {service.description}
                                </p>
                                <div className="border-t pt-6">
                                    <h4 className="text-sm font-semibold mb-3">Key Features:</h4>
                                    <ul className="space-y-2">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-sm text-muted-foreground">
                                                <Check className="mr-2 h-4 w-4 text-primary" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
