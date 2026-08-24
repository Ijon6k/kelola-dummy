import { Metadata } from "next";
import LandingPage from "@/components/landingpage/LandingPage";

export const metadata: Metadata = {
    title: "KelolaLimbah | Industrial Waste Traceability Platform",
    description:
        "KelolaLimbah helps industrial companies track, verify, and report waste across facilities and vendors with transparent, auditable data.",
};

export default function Home() {
    return <LandingPage />;
}

