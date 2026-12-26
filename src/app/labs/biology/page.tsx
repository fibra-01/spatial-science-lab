import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import BiologyLabView from "@/components/labs/BiologyLabView";

export const metadata: Metadata = {
  title: "Biology Laboratory | Spatial Science Lab",
  description:
    "Study cells, human biology, plants, genetics, ecology, evolution, microbiology, reproduction and biotechnology with interactive lessons, a 3D animal cell and safe virtual experiments.",
};

export default function BiologyLabPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="Biology" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <BiologyLabView />
      </main>
      <SiteFooter />
    </div>
  );
}
