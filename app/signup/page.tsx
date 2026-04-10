"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signup } from "@/lib/mockAuth";
import Input from "@/components/ui/Input";
import { StarrySky } from "@/components/StarrySky";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const result = signup(username, password);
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
      <div className="absolute bottom-[-20%] left-[-10%] h-[50%] w-[50%] rounded-full bg-indigo-500/5 blur-3xl animate-gradient-shift" />
      <div className="absolute top-[-10%] right-[-5%] h-[40%] w-[40%] rounded-full bg-blue-500/5 blur-3xl animate-gradient-shift" style={{ animationDelay: "3s" }} />

      <div className="z-10 w-full max-w-md">
        <div className="mb-8 text-center animate-slide-up">
          <Link href="/" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform hover:scale-110 focus-ring">
            <span className="text-2xl font-bold">G</span>
          </Link>
          <h1 className="mt-6 text-3xl font-black tracking-tight text-foreground">Create Account</h1>
          <p className="mt-2 text-foreground/60">Join thousands of students using GlenVault</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-border bg-background/50 p-8 shadow-xl backdrop-blur-xl sm:p-10 animate-slide-up stagger-1">
          <div className="animate-slide-up stagger-2">
            <Input
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Pick a unique username"
              required
            />
          </div>

          <div className="animate-slide-up stagger-3">
            <Input
              label="Email (Optional)"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
            />
          </div>

          <div className="animate-slide-up stagger-4">
            <Input
              label="Password"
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
            className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-primary py-3.5 text-white shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 focus-ring"
          >
            <span className={`transition-all ${isLoading ? 'opacity-0' : 'opacity-100'} font-bold`}>
              Create Account
            </span>
            {isLoading && (
              <div className="absolute flex items-center justify-center">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              </div>
            )}
          </button>

          <p className="text-center text-sm font-medium text-foreground/60">
            Already have an account? <Link href="/login" className="text-primary hover:underline">Sign In</Link>
          </p>
        </form>

        <p className="mt-8 text-center text-xs text-foreground/30">
          By signing up, you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}
