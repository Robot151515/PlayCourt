import { Search, MapPin } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <div className="relative bg-background pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pattern-dots pattern-blue-500 pattern-bg-white pattern-size-4 pattern-opacity-10" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Temukan Lapangan Favoritmu, <br className="hidden md:block" />
          <span className="text-primary">Kapan Saja, Di Mana Saja.</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Platform reservasi lapangan olahraga terlengkap. Pesan lapangan Futsal, Basket, Badminton, hingga Tenis dengan mudah dan cepat tanpa perlu antre.
        </p>

        {/* Search Bar */}
        <div className="mt-10 max-w-3xl mx-auto bg-card rounded-2xl shadow-xl p-2 md:p-4 border">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Cari lapangan atau olahraga..." 
                className="pl-10 h-12 border-none bg-muted/50 rounded-xl w-full"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-border" />
            <div className="flex-1 w-full relative">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Lokasi Anda" 
                className="pl-10 h-12 border-none bg-muted/50 rounded-xl w-full"
              />
            </div>
            <Link href="/lapangan" className={cn(buttonVariants({ size: "lg", variant: "default" }), "w-full md:w-auto h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium px-8 flex items-center justify-center")}>
              Cari Sekarang
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
