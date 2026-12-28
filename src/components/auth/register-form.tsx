'use client'

import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap } from "lucide-react";

const RegisterForm = () => {

    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setError("");
        setIsLoading(true);

        try {
            const result = await signUp.email({
                name,
                email,
                password,
                image: image.trim() || undefined,
            })
            if(result.error){
                setError(result.error.message || "Registration Failed.");
                return;
            }
            router.push("/login");
        } 
        catch {
            setError("Something went wrong! Please try again.")    
        }
        finally{
            setIsLoading(false);
        }
    }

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
                    Create your account
                </CardTitle>

                <CardDescription>
                    Start your learning journey today.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">

                    {/* Full Name field */}
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="h-10"
                        />
                    </div>

                    {/* Email field */}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="h-10"
                        />
                    </div>

                    {/* Image field */}
                    <div className="space-y-2">
                        <Label htmlFor="image">Profile Photo Link</Label>
                        <Input
                            id="image"
                            name="image"
                            type="url"
                            placeholder="Enter the photo url"
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            className="h-10"
                        />
                    </div>

                    {/* Password field */}
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Create a strong password"
                            minLength={8}
                            maxLength={128}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="h-10"
                        />
                    </div>

                    {/* Confirm Password field */}
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            minLength={8}
                            maxLength={128}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="h-10"
                        />
                    </div>

                    {/* Error rendering */}
                    {error && (
                        <p className="text-sm text-red-500">
                            {error}
                        </p>
                    )}

                    {/* Creating account button */}
                    <Button 
                        type="submit" 
                        className="h-10 w-full"
                        disabled = {isLoading}
                    >
                        { isLoading? "Creating Account ..." : "Create Account"}
                    </Button>
                </form>

                {/* Divider */}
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

                {/* Google sign in button */}
                <Button
                    type="button"
                    variant="outline"
                    className="h-10 w-full"
                >
                    <FcGoogle className="h-5 w-5" />
                    Continue with Google
                </Button>

                <p className="mt-5 text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="font-medium text-primary hover:underline"
                    >
                        Sign in
                    </Link>
                </p>
            </CardContent>
        </Card>
    );
};

export default RegisterForm;