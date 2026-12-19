import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Journey } from "@/components/sections/Journey";
import { Currently } from "@/components/sections/Currently";

export const metadata: Metadata = {
  title: "About",
  description: "About Nirav Korat: a B.Tech ICT student exploring AI, finance and modern software development.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-[var(--nav-h)]">
      <About />
      <Journey />
      <Currently />
    </div>
  );
}
