import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MathematicsLabView from "@/components/labs/MathematicsLabView";

export const metadata: Metadata = {
  title: "Mathematics & Computational Science Laboratory | Spatial Science Lab",
  description:
    "Build fluency in algebra, geometry, trigonometry, functions, statistics, probability, calculus and numerical methods with interactive graphs and worked examples.",
};

export default function MathematicsLabPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="Maths" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <MathematicsLabView />
      </main>
      <SiteFooter />
    </div>
  );
}
