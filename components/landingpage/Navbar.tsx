"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-white/90 backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4" aria-label="Global">
                {/* Logo Section */}
                <div className="flex lg:flex-1">
                    <Link href="/" className="flex items-center gap-2">
                        <img 
                            src="/logo/LogoKelola.svg" 
                            alt="KelolaLimbah Logo" 
                            className="h-9 w-auto object-contain"
                        />
                    </Link>
                </div>

                {/* Desktop Menu Icon for Mobile */}
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[#0F172A]"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <span className="sr-only">Toggle menu</span>
                        {isMenuOpen ? (
                            <X className="h-6 w-6" aria-hidden="true" />
                        ) : (
                            <Menu className="h-6 w-6" aria-hidden="true" />
                        )}
                    </button>
                </div>

                {/* Center Links (Desktop) */}
                <div className="hidden lg:flex lg:gap-x-10">
                    <Link href="#platform" className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors">
                        Platform
                    </Link>
                    <Link href="#solutions" className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors">
                        Solutions
                    </Link>
                    <Link href="#resources" className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors">
                        Resources
                    </Link>
                    <Link href="#company" className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors">
                        Company
                    </Link>
                    <Link href="#pricing" className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors">
                        Pricing
                    </Link>
                </div>

                {/* Right CTAs (Desktop) */}
                <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-x-6">
                    <Link href="/login" className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors">
                        Log in
                    </Link>
                    <Link
                        href="/request-demo"
                        className="inline-flex items-center justify-center rounded-sm bg-[#0B5D4D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#094d3f] transition-all duration-200 group"
                    >
                        Request Demo
                        <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </nav>

            {/* Mobile Menu (Drawer) */}
            {isMenuOpen && (
                <div className="lg:hidden border-t border-[#E5E7EB] bg-white px-6 py-4 space-y-4 animate-in fade-in slide-in-from-top duration-200">
                    <div className="flex flex-col space-y-3">
                        <Link 
                            href="#platform" 
                            className="text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Platform
                        </Link>
                        <Link 
                            href="#solutions" 
                            className="text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Solutions
                        </Link>
                        <Link 
                            href="#resources" 
                            className="text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Resources
                        </Link>
                        <Link 
                            href="#company" 
                            className="text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Company
                        </Link>
                        <Link 
                            href="#pricing" 
                            className="text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Pricing
                        </Link>
                    </div>
                    <hr className="border-[#E5E7EB]" />
                    <div className="flex flex-col gap-3">
                        <Link 
                            href="/login" 
                            className="text-center text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Log in
                        </Link>
                        <Link
                            href="/request-demo"
                            className="block text-center rounded-sm bg-[#0B5D4D] px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#094d3f]"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Request Demo
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
