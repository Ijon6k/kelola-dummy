"use client";

import { useState } from "react";
import { ArrowRight, Lock, Mail, Sparkles, Building2, Factory, Truck, ShieldCheck, BarChart3 } from "lucide-react";
import { loginSession, ROLE_DEFAULT_REDIRECTS } from "@/lib/auth";
import { apiServices } from "@/lib/api/services";
import { DEMO_USERS } from "@/lib/mock-data";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleQuickSelect = (userEmail: string) => {
        setEmail(userEmail);
        setPassword("demo1234");
        setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            // Call login API
            const { data: session, message } = await apiServices.login({ email, password });

            if (session?.access_token) {
                loginSession(session.access_token, session.user);
                
                // Redirect dynamically based on user role
                const role = session.user.role;
                let redirectUrl = ROLE_DEFAULT_REDIRECTS[role] || "/dashboard";
                
                // If it's a facility user with office email, redirect directly to office
                if (role === "user-pabrik" && session.user.email.toLowerCase().includes("office")) {
                    redirectUrl = "/office/home";
                }
                
                window.location.href = redirectUrl;
                return;
            }

            const errorMsg = message || "Login failed";
            throw new Error(errorMsg);

        } catch (err: unknown) {
            console.error("Login failed:", err);
            const message = err instanceof Error ? err.message : "Invalid credentials or Server Unreachable";
            setError(message);
            setLoading(false);
        }
    };

    const getRoleIcon = (role: string, email: string) => {
        if (role === "admin-kelola") return <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />;
        if (role === "user-vendor") return <Truck className="w-3.5 h-3.5 text-amber-500" />;
        if (email.includes("office")) return <Building2 className="w-3.5 h-3.5 text-blue-500" />;
        if (role === "user-pabrik") return <Factory className="w-3.5 h-3.5 text-emerald-500" />;
        return <BarChart3 className="w-3.5 h-3.5 text-violet-500" />;
    };

    return (
        <div className="space-y-6 w-full">
            {/* Quick Demo Accounts Selection for Presentation */}
            <div className="p-3.5 bg-zinc-50 rounded-xl border border-zinc-200/80 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Quick Demo Accounts (1-Click Pilih)</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {DEMO_USERS.map((user) => (
                        <button
                            key={user.id}
                            type="button"
                            onClick={() => handleQuickSelect(user.email)}
                            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                                email === user.email
                                    ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                                    : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-100/70"
                            }`}
                        >
                            {getRoleIcon(user.role, user.email)}
                            <span className="truncate font-medium">
                                {user.email.split("@")[0]}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 w-full">
                {error && (
                    <div className="p-3 text-xs bg-red-50 text-red-600 rounded-lg border border-red-200 animate-in fade-in slide-in-from-top-1 duration-200">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label htmlFor="email-input" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                            <input
                                id="email-input"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                className="w-full h-12 bg-white border border-zinc-200 rounded-lg px-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="password-input" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                                Password
                            </label>
                            <span className="text-xs text-zinc-400">
                                Demo: bebas / otomatis
                            </span>
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                            <input
                                id="password-input"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full h-12 bg-white border border-zinc-200 rounded-lg px-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 flex items-center justify-center gap-2 bg-zinc-950 text-white font-bold text-sm rounded-lg hover:bg-zinc-800 active:bg-zinc-900 transition-all shadow-sm disabled:bg-zinc-400 disabled:cursor-not-allowed cursor-pointer"
                >
                    {loading ? "Signing In..." : "Sign In to Demo"}
                    <ArrowRight className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
}
