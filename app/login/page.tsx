"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "@/lib/mockAuth";
import Input from "@/components/ui/Input";
import { StarrySky } from "@/components/StarrySky";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const result = login(username, password);
      if (result.success) {
        localStorage.setItem("user", JSON.stringify(result.user));
        window.dispatchEvent(new Event("loginStatusChange"));
        router.push("/dashboard");
      }
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <StarrySky interactive={false} speedMultiplier={0.5} />
      <div className="absolute top-[-20%] right-[-10%] h-[50%] w-[50%] rounded-full bg-blue-500/5 blur-3xl animate-gradient-shift" />
      <div className="absolute bottom-[-10%] left-[-5%] h-[40%] w-[40%] rounded-full bg-indigo-500/5 blur-3xl animate-gradient-shift" style={{ animationDelay: "3s" }} />

      <div className="z-10 w-full max-w-md">
        <div className="mb-8 text-center animate-slide-up">
          <Link href="/" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform hover:scale-110 focus-ring">
            <span className="text-2xl font-bold">G</span>
          </Link>
          <h1 className="mt-6 text-3xl font-black tracking-tight text-foreground">Welcome Back</h1>
          <p className="mt-2 text-foreground/60">Enter your credentials to access your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-border bg-background/50 p-8 shadow-xl backdrop-blur-xl sm:p-10 animate-slide-up stagger-1">
          <div className="animate-slide-up stagger-2">
            <Input
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. student_123"
              required
            />
          </div>

          <div className="animate-slide-up stagger-3">
            <Input
              label="Password"
              rightLabel={<a href="#" className="text-xs font-medium text-primary hover:underline">Forgot password?</a>}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-primary py-3.5 text-white shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 focus-ring animate-slide-up stagger-4"
          >
            <span className={`transition-all ${isLoading ? 'opacity-0' : 'opacity-100'} font-bold`}>
              Sign In
            </span>
            {isLoading && (
              <div className="absolute flex items-center justify-center">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              </div>
            )}
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-foreground/40">Or continue with</span></div>
          </div>

          <p className="text-center text-sm font-medium text-foreground/60">
            Don&apos;t have an account? <Link href="/signup" className="text-primary hover:underline">Create Account</Link>
          </p>
        </form>

        <p className="mt-8 text-center text-xs text-foreground/30">
          &copy; {new Date().getFullYear()} GlenVault. All rights reserved.
        </p>
      </div>
    </div>
  );
}
