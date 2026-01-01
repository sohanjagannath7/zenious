import { ContactForm } from "@/components/contact-form";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <section className="bg-muted py-16 md:py-24">
                <div className="container px-4 md:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">Contact Us</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        We'd love to hear from you. Get in touch with us for any inquiries or assistance.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                                <p className="text-muted-foreground mb-8">
                                    Fill out the form and our team will get back to you within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <MapPin className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-semibold mb-1">Our Office</h3>
                                        <p className="text-muted-foreground">
                                            123 Business Park, Tech City,<br />
                                            Bangalore, India 560100
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <Mail className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-semibold mb-1">Email Us</h3>
                                        <p className="text-muted-foreground">info@zenioushr.com</p>
                                        <p className="text-muted-foreground">careers@zenioushr.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <Phone className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-semibold mb-1">Call Us</h3>
                                        <p className="text-muted-foreground">+91 98765 43210</p>
                                        <p className="text-muted-foreground">+91 80 1234 5678</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <Clock className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-semibold mb-1">Working Hours</h3>
                                        <p className="text-muted-foreground">Mon - Fri: 9:00 AM - 6:00 PM</p>
                                        <p className="text-muted-foreground">Sat: 9:00 AM - 1:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="rounded-xl border bg-card p-8 shadow-sm">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
