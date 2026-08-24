import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import IndustryValidation from "./IndustryValidation";
import ProblemSection from "./ProblemSection";
import WorkflowSection from "./WorkflowSection";
import VendorIndependentSection from "./VendorIndependentSection";
import DashboardShowcase from "./DashboardShowcase";
import CTASection from "./CTASection";
import Footer from "./Footer";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-[#0F172A] antialiased">
            <Navbar />
            <main>
                <Hero />
                <IndustryValidation />
                <ProblemSection />
                <WorkflowSection />
                <VendorIndependentSection />
                <DashboardShowcase />
                <CTASection />
            </main>
            <Footer />
        </div>
    );
}
