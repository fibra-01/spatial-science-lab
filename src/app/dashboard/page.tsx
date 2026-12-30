import type { Metadata } from "next";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import StudentDashboard from "@/components/StudentDashboard";

export const metadata: Metadata = {
  title: "Student Dashboard | Spatial Science Lab",
  description:
    "Track completed lessons, quiz history, topic mastery and resume learning across the five Spatial Science Lab subjects.",
};

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="Dashboard" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <StudentDashboard />
      </main>
      <SiteFooter />
    </div>
  );
}
