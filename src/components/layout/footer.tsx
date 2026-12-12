import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { FaFacebookF, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="border-t bg-background">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

                    {/* Brand section */}
                    <div>
                        <div className="flex items-center gap-2">
                            <GraduationCap className="h-7 w-7 text-primary" />
                            <span className="text-xl font-bold tracking-tight">
                                SkillSphere
                            </span>
                        </div>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                            Empowering learners to build practical skills and achieve
                            their goals through accessible, high-quality online courses.
                        </p>
                        <div className="mt-6 flex items-center gap-4">
                            <Link href="#" aria-label="GitHub" className="text-muted-foreground transition-colors hover:text-foreground">
                                <FaGithub className="h-5 w-5" />
                            </Link>

                            <Link href="#" aria-label="LinkedIn" className="text-muted-foreground transition-colors hover:text-foreground">
                                <FaLinkedin className="h-5 w-5" />
                            </Link>

                            <Link href="#" aria-label="Facebook" className="text-muted-foreground transition-colors hover:text-foreground">
                                <FaFacebookF className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Explore section */}
                    <div>
                        <h3 className="text-base font-semibold">
                            Explore
                        </h3>

                        <ul className="mt-4 space-y-3">
                            <li>
                                <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link href="/courses" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                                    Courses
                                </Link>
                            </li>

                            <li>
                                <Link href="/my-profile" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                                    My Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support section */}
                    <div>
                        <h3 className="text-base font-semibold">
                            Support
                        </h3>

                        <ul className="mt-4 space-y-3">
                            <li>
                                <Link
                                    href="/terms"
                                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/privacy"
                                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>

                        <div className="mt-6">
                            <h4 className="text-sm font-semibold">
                                Contact
                            </h4>

                            <a
                                href="mailto:contact@skillsphere.com"
                                className="mt-3 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
                            >
                                contact@skillsphere.com
                            </a>
                        </div>
                    </div>

                </div>
                <div className="mt-12 border-t pt-6">
                    <p className="text-center text-sm text-muted-foreground">
                        © {new Date().getFullYear()} SkillSphere. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;