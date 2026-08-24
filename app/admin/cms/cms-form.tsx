"use client";

import { useState } from "react";
import { ArrowRight, Lock, Mail, User, ShieldAlert, Server } from "lucide-react";

// Placeholder schema from backend for dynamic fields
const DYNAMIC_FORM_SCHEMA = [
    { name: "department", label: "Department", type: "text", required: false, icon: Server },
    { name: "phone_number", label: "Phone Number", type: "text", required: false, icon: Server }
];

export default function CmsForm() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user-manager");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Creating user:", { username, email, password, role });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 w-full">
            <div className="space-y-4">
                {/* Username Field */}
                <div className="space-y-2">
                    <label htmlFor="field-username" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        Username
                    </label>
                    <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                            id="field-username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="johndoe"
                            className="w-full h-12 bg-white border border-zinc-200 rounded-lg px-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all"
                            required
                        />
                    </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                    <label htmlFor="field-email" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                            id="field-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="w-full h-12 bg-white border border-zinc-200 rounded-lg px-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all"
                            required
                        />
                    </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                    <label htmlFor="field-password" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        Password
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                            id="field-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full h-12 bg-white border border-zinc-200 rounded-lg px-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all"
                            required
                        />
                    </div>
                </div>

                {/* Role Field */}
                <div className="space-y-2">
                    <label htmlFor="field-role" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        Role
                    </label>
                    <div className="relative">
                        <ShieldAlert className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <select
                            id="field-role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full h-12 bg-white border border-zinc-200 rounded-lg px-11 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all appearance-none cursor-pointer"
                            required
                        >
                            <option value="admin-kelola">Admin Kelola</option>
                            <option value="user-manager">User Manager</option>
                            <option value="user-vendor">User Vendor</option>
                            <option value="user-pabrik">User Pabrik</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-zinc-500">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                        </div>
                    </div>
                </div>

                {/* Divider for Dynamic Fields */}
                <div className="py-2 flex items-center gap-4">
                    <div className="h-px flex-1 bg-zinc-200"></div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Additional Data</span>
                    <div className="h-px flex-1 bg-zinc-200"></div>
                </div>

                {/* Dynamic Fields Section (Server-Driven UI Pattern) */}
                {DYNAMIC_FORM_SCHEMA.map((field, idx) => (
                    <div key={idx} className="space-y-2">
                        <label htmlFor={`field-${field.name}`} className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                            {field.label} {field.required && "*"}
                        </label>
                        <div className="relative">
                            <field.icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                            <input
                                id={`field-${field.name}`}
                                aria-label={field.label}
                                type={field.type}
                                placeholder={`Enter ${field.label.toLowerCase()}`}
                                className="w-full h-12 bg-white border border-zinc-200 border-dashed rounded-lg px-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 focus:border-zinc-900 transition-all"
                                required={field.required}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="submit"
                className="w-full h-12 flex items-center justify-center gap-2 bg-zinc-950 text-white font-bold text-sm rounded-lg hover:bg-zinc-800 active:bg-zinc-900 transition-all shadow-sm"
            >
                Create Account
                <ArrowRight className="w-4 h-4" />
            </button>
        </form>
    );
}
