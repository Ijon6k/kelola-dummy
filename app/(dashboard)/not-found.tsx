"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
      <div className="text-center space-y-6 max-w-md">
        {/* Large 404 text with gradient */}
        <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gray-200 to-gray-400">
          404
        </h1>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900 italic uppercase tracking-wider">Dashboard Page Not Found</h2>
          <p className="text-gray-500">
            Sorry, the page you are looking for inside the dashboard is unavailable or has been moved.
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6">
          <Button asChild variant="outline" className="border-gray-200 hover:bg-gray-50 text-gray-700 h-12">
            <Link href="/dashboard/sludge-waste-dashboard">
              <i className="fi fi-rr-stats mr-2"></i>
              Sludge Waste
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="border-gray-200 hover:bg-gray-50 text-gray-700 h-12">
            <Link href="/operations/activity-log">
              <i className="fi fi-rr-time-fast mr-2"></i>
              Activity Log
            </Link>
          </Button>

          <Button asChild variant="outline" className="border-gray-200 hover:bg-gray-50 text-gray-700 h-12">
            <Link href="/dashboard/domestic-waste">
              <i className="fi fi-rr-layers mr-2"></i>
              Domestic Waste
            </Link>
          </Button>

          <Button asChild className="bg-gray-900 hover:bg-gray-800 text-white shadow-lg h-12">
            <Link href="/dashboard/waste-overview">
              <i className="fi fi-rr-apps mr-2"></i>
              Main Dashboard
            </Link>
          </Button>
        </div>

        <div className="pt-12">
          <div className="h-px bg-gray-100 w-full mb-6"></div>
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} <span className="font-semibold">KelolaLimbah</span>. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
