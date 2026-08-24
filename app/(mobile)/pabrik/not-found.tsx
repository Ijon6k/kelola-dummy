import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function PabrikNotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center text-gray-900 bg-white">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                <FileQuestion className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Halaman Tidak Ditemukan</h2>
            <p className="text-sm text-gray-500 mb-8 max-w-[280px]">
                Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
            </p>
            <Link 
                href="/pabrik/home" 
                className="px-6 py-3 bg-zinc-950 text-white font-bold text-sm rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
            >
                Kembali ke Beranda
            </Link>
        </div>
    );
}
