"use client";

import { Menu } from "lucide-react";

import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";

import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2">
                    <GraduationCap className="h-7 w-7 text-primary" />
                    <span className="text-xl font-bold tracking-tight">SkillSphere</span>
                </Link>
                <nav className="hidden items-center gap-8 md:flex">
                    <Link
                        href="/"
                        aria-current={pathname === "/" ? "page" : undefined}
                        className={`text-sm font-medium transition-colors ${pathname === '/' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                        Home
                    </Link>

                    <Link
                        href="/courses"
                        aria-current={pathname === "/courses" ? "page" : undefined}
                        className={`text-sm font-medium transition-colors ${pathname === '/courses' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                        Courses
                    </Link>

                    <Link
                        href="/my-profile"
                        aria-current={pathname === "/my-profile" ? "page" : undefined}
                        className={`text-sm font-medium transition-colors ${pathname === '/my-profile' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                        My Profile
                    </Link>
                </nav>
                <Sheet>
                    <SheetTrigger className="md:hidden">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open navigation menu</span>
                    </SheetTrigger>

                    <SheetContent side="left">
                        <div className="flex flex-col gap-6 p-4">
                            <SheetClose
                                render={
                                    <Link
                                        href="/"
                                        className="text-base font-medium"
                                    />
                                }
                            >
                                Home
                            </SheetClose>

                            <SheetClose
                                render={
                                    <Link
                                        href="/courses"
                                        className="text-base font-medium"
                                    />
                                }
                            >
                                Courses
                            </SheetClose>

                            <SheetClose
                                render={
                                    <Link
                                        href="/my-profile"
                                        className="text-base font-medium"
                                    />
                                }
                            >
                                My Profile
                            </SheetClose>
                        </div>
                        <div className="mt-6 flex flex-col gap-3 border-t pt-6">
                            <SheetClose
                                render={
                                    <Link
                                        href="/login"
                                        className="inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-medium hover:bg-muted"
                                    />
                                }
                            >
                                Login
                            </SheetClose>

                            <SheetClose
                                render={
                                    <Link
                                        href="/register"
                                        className="inline-flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/80"
                                    />
                                }
                            >
                                Register
                            </SheetClose>
                        </div>
                    </SheetContent>
                </Sheet>

                <div className="hidden md:flex items-center gap-3">
                    <Link
                        href="/login"
                        className="inline-flex h-9 border border-border items-center justify-center px-4 text-sm font-medium transition-colors hover:bg-muted rounded-lg">
                        Login
                    </Link>

                    <Link href="/register" className="bg-primary hover:bg-primary/80 text-primary-foreground inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors">
                        Register
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;