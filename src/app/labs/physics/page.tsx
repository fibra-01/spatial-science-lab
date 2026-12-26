import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PhysicsLabView from "@/components/labs/PhysicsLabView";

export const metadata: Metadata = {
  title: "Physics Laboratory | Spatial Science Lab",
  description:
    "Investigate motion, forces, energy, electricity, waves, optics, thermal physics and magnetism through structured lessons and interactive virtual experiments.",
};

export default function PhysicsLabPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="Physics" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <PhysicsLabView />
      </main>
      <SiteFooter />
    </div>
  );
}
