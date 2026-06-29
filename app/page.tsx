import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/features/landing/HeroSection";
import { CategoriesSection } from "@/features/landing/CategoriesSection";
import { FeaturedCourts } from "@/features/landing/FeaturedCourts";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col min-h-screen">
        <HeroSection />
        <CategoriesSection />
        <FeaturedCourts />
        {/* Testimoni & FAQ bisa ditambahkan di sini nantinya */}
      </main>
      <Footer />
    </>
  );
}
