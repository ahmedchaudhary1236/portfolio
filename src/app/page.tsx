import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Statistics, Featured Projects, Services, Testimonials, Brands,
          and Contact CTA sections are built in the following phases and
          will be composed here as additional Server Components. */}
    </>
  );
}
