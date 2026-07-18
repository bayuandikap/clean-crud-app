import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AdminSidebar from "@/components/AdminSidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Scalable Next.js Admin Panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-slate-50/50">
      <body className={`${inter.className} h-full`}>
        {/* Persistent Admin Layout Frame */}
        <div className="min-h-full">
          <AdminSidebar />
          
          {/* Main Content Workspace viewport offset to clear the sidebar */}
<div className="pt-16 md:pt-0 md:pl-64">
  <header className="hidden md:flex h-16 items-center border-b bg-white px-8 justify-between shadow-sm">
    <span className="text-sm font-medium text-gray-500">Welcome back, Admin</span>
    <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
      A
    </div>
  </header>
  
  <div className="p-4 md:p-8">{children}</div>
</div>
        </div>
      </body>
    </html>
  );
}