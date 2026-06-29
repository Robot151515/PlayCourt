import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Search, Filter, MapPin, Star } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";

const sportCategories = ["Semua", "Futsal", "Badminton", "Basket", "Tenis", "Voli"];

// Helper function to calculate average rating (dummy)
const getRating = (reviews: any[]) => {
  if (!reviews || reviews.length === 0) return (Math.random() * (5 - 4) + 4).toFixed(1); // Random 4.0 - 5.0 for dummy
  const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
  return (sum / reviews.length).toFixed(1);
};

export default async function LapanganPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const courts = await prisma.pc_courts.findMany({
    include: {
      pc_sports: true,
      pc_reviews: true,
      pc_court_images: true,
    }
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary/5 border-b py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Cari Lapangan</h1>
            <p className="text-muted-foreground mb-6">Temukan lapangan olahraga terbaik di sekitarmu</p>
            <div className="flex flex-col md:flex-row gap-3 max-w-3xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Nama lapangan atau olahraga..." className="pl-10 h-11" />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Lokasi" className="pl-10 h-11" />
              </div>
              <Button className="h-11 px-8">Cari</Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {sportCategories.map((cat) => (
              <Badge
                key={cat}
                variant={cat === "Semua" ? "default" : "outline"}
                className="cursor-pointer text-sm px-4 py-1.5 hover:bg-primary hover:text-white transition-colors"
              >
                {cat}
              </Badge>
            ))}
          </div>

          {/* Results */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground text-sm">{courts.length} lapangan ditemukan</p>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courts.map((court) => (
              <Card key={court.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border/50">
                <div className="h-44 bg-muted relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={court.pc_court_images?.[0]?.image_url || `https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop`}
                    alt={court.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 right-3 bg-primary text-white">{court.pc_sports?.name}</Badge>
                </div>
                <CardHeader className="p-4 pb-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-base line-clamp-1">{court.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500 shrink-0 ml-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium text-foreground">{getRating(court.pc_reviews)}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <div className="flex items-center text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 mr-1 shrink-0" />
                    {court.location_text}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{court.pc_reviews?.length || Math.floor(Math.random() * 100 + 10)} ulasan</p>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between items-center border-t border-border/50 bg-muted/10">
                  <div className="mt-4">
                    <span className="text-xs text-muted-foreground">Mulai dari</span>
                    <div className="font-bold text-primary">
                      Rp {Number(court.price_per_hour).toLocaleString("id-ID")}
                      <span className="text-xs font-normal text-muted-foreground">/jam</span>
                    </div>
                  </div>
                  <Link href={`/lapangan/${court.id}`} className={cn(buttonVariants({ size: "sm" }), "bg-primary hover:bg-primary/90 text-white mt-4")}>
                    Detail
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
