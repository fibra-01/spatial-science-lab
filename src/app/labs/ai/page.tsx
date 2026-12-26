import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import AiLabView from "@/components/labs/AiLabView";

export const metadata: Metadata = {
  title: "AI Science Laboratory | Spatial Science Lab",
  description:
    "Learn how artificial intelligence learns from data: machine learning, neural networks, natural language processing, generative AI, computer vision and responsible evaluation.",
};

export default function AiLabPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="AI Science" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <AiLabView />
      </main>
      <SiteFooter />
    </div>
  );
}
