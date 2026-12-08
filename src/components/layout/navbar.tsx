"use client";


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
                <div className="flex items-center gap-3">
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