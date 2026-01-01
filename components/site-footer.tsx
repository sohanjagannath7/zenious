import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function SiteFooter() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container px-4 py-8 md:px-8 md:py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-xl font-bold text-primary">Zenious HR Solutions</span>
                        </Link>
                        <p className="mt-4 text-sm text-muted-foreground">
                            Empowering businesses through people. Your trusted partner for recruitment,
                            compliance, and workforce transformation.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold">Quick Links</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <Link href="/about" className="text-muted-foreground hover:text-primary">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="text-muted-foreground hover:text-primary">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/careers" className="text-muted-foreground hover:text-primary">
                                    Job Seekers
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-muted-foreground hover:text-primary">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold">Contact</h3>
                        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            <li>info@zenioushr.com</li>
                            <li>+91 98765 43210</li>
                            <li>
                                123 Business Park,<br />
                                Tech City, Bangalore,<br />
                                India 560100
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold">Follow Us</h3>
                        <div className="mt-4 flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Zenious HR Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
