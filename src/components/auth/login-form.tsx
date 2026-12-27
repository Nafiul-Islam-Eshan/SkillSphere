import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

const LoginForm = () => {
    return (
        <Card className="w-full max-w-md">
            <CardHeader className="items-center text-center">
                <div className="flex items-center gap-2">
                    <GraduationCap className="h-8 w-8 text-primary" />
                    <span className="text-2xl font-bold tracking-tight">
                        SkillSphere
                    </span>
                </div>

                <CardTitle className="text-2xl font-bold">
                    Welcome back
                </CardTitle>

                <CardDescription>
                    Sign in to continue learning.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            className="h-10"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            className="h-10"
                        />
                    </div>

                    <Button type="submit" className="h-10 w-full">
                        Sign In
                    </Button>
                </form>

                <div className="relative my-5">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>

                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            Or continue with
                        </span>
                    </div>
                </div>

                <Button type="button" variant="outline" className="h-10 w-full">
                    <FcGoogle className="h-5 w-5" />
                    Continue with Google
                </Button>

                <p className="mt-5 text-center text-sm text-muted-foreground">
                    Do not have an account?{" "}
                    <Link
                        href="/register"
                        className="font-medium text-primary hover:underline"
                    >
                        Create one
                    </Link>
                </p>
            </CardContent>
        </Card>
    );
};

export default LoginForm;