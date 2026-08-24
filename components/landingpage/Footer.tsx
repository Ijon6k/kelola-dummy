"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

const sections = [
    {
        title: "Platform",
        links: [
            { label: "Overview", href: "#platform" },
            { label: "Features", href: "#platform" },
            { label: "Integrations", href: "#platform" },
            { label: "Security", href: "#platform" },
        ],
    },
    {
        title: "Solutions",
        links: [
            { label: "By Industry", href: "#solutions" },
            { label: "By Use Case", href: "#solutions" },
            { label: "Enterprise", href: "#solutions" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Product Guide", href: "#resources" },
            { label: "Case Studies", href: "#resources" },
            { label: "Blog", href: "#resources" },
            { label: "Help Center", href: "#resources" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About Us", href: "#company" },
            { label: "Careers", href: "#company" },
            { label: "Contact", href: "#company" },
        ],
    },
];

export default function Footer() {

    return (
        <footer className="bg-white border-t border-[#E5E7EB] py-16" id="company">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Brand column */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link href="/" className="inline-block">
                            <img
                                src="/logo/LogoKelola.svg"
                                alt="KelolaLimbah Logo"
                                className="h-8 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-sm text-[#64748B] max-w-xs leading-relaxed">
                            Industrial Waste Traceability Platform for a Sustainable Future. Empowering enterprises with audit-ready operational transparency.
                        </p>
                        <div className="text-xs text-[#64748B] pt-4">
                            © {new Date().getFullYear()} KelolaLimbah. All rights reserved.
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
                        {sections.map((sec, idx) => (
                            <div key={idx} className="space-y-4">
                                <h4 className="text-sm font-bold text-[#0F172A] tracking-wider uppercase">
                                    {sec.title}
                                </h4>
                                <ul className="space-y-2.5">
                                    {sec.links.map((link, lIdx) => (
                                        <li key={lIdx}>
                                            <Link
                                                href={link.href}
                                                className="text-sm text-[#64748B] hover:text-[#0F172A] transition-colors leading-relaxed"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Connect column */}
                    <div className="lg:col-span-1 space-y-4">
                        <h4 className="text-sm font-bold text-[#0F172A] tracking-wider uppercase">
                            Connect
                        </h4>
                        <div className="flex gap-4">
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] text-[#64748B] hover:border-[#0F172A] hover:text-[#0F172A] transition-all"
                                aria-label="LinkedIn"
                            >
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:info@kelolalimbah.com"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] text-[#64748B] hover:border-[#0F172A] hover:text-[#0F172A] transition-all"
                                aria-label="Email"
                            >
                                <Mail className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
