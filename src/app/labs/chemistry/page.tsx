import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ChemistryLabView from "@/components/labs/ChemistryLabView";

export const metadata: Metadata = {
  title: "Chemistry Laboratory | Spatial Science Lab",
  description:
    "Explore atomic structure, bonding, stoichiometry, acids and bases, equilibrium and environmental chemistry with 3D molecules and safe virtual experiments.",
};

export default function ChemistryLabPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="Chemistry" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <ChemistryLabView />
      </main>
      <SiteFooter />
    </div>
  );
}
