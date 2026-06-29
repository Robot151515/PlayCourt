import { Star, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { cn } from "@/lib/utils";

export async function FeaturedCourts() {
  let courts: any[] = [];
  
  try {
    courts = await prisma.pc_courts.findMany({
      take: 3,
      include: {
        pc_sports: true,
        pc_court_images: {
          where: { is_primary: true },
          take: 1
        },
        pc_reviews: {
          select: { rating: true }
        }
      }
    });
  } catch (error) {
    console.error("Failed to fetch courts from database. Please configure DATABASE_URL in .env", error);
  }

  // Calculate rating from reviews if there are any
  const getRating = (reviews: { rating: number }[]) => {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, rev) => acc + rev.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Lapangan Populer</h2>
            <p className="mt-4 text-muted-foreground">Rekomendasi lapangan dengan rating tertinggi.</p>
          </div>
          <Link href="/lapangan" className={cn(buttonVariants({ variant: "outline" }), "hidden md:flex")}>
            Lihat Semua
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courts.length > 0 ? courts.map((court) => (
            <Card key={court.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border/50">
              <div className="relative h-48 w-full bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={court.pc_court_images?.[0]?.image_url || "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop"} 
                  alt={court.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-white">
                  {court.pc_sports?.name || "Sport"}
                </Badge>
              </div>
              <CardHeader className="p-5 pb-0">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-xl line-clamp-1">{court.name}</h3>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium text-foreground">{getRating(court.pc_reviews)}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-5 pt-3">
                <div className="flex items-center text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {court.location_text}
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <Clock className="w-4 h-4 mr-1" />
                  Buka {new Date(court.open_time).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})} - {new Date(court.close_time).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})}
                </div>
              </CardContent>
              <CardFooter className="p-5 pt-0 flex justify-between items-center border-t mt-4 border-border/50 bg-muted/10">
                <div className="mt-4">
                  <span className="text-sm text-muted-foreground">Mulai dari</span>
                  <div className="font-bold text-lg text-primary">
                    Rp {Number(court.price_per_hour).toLocaleString("id-ID")}
                    <span className="text-sm font-normal text-muted-foreground">/jam</span>
                  </div>
                </div>
                <Link href={`/lapangan/${court.id}`} className={cn(buttonVariants({ variant: "default" }), "mt-4 bg-primary hover:bg-primary/90 text-white")}>
                  Detail
                </Link>
              </CardFooter>
            </Card>
          )) : (
            <div className="col-span-3 text-center py-20 border rounded-lg border-dashed bg-muted/20">
              <h3 className="text-lg font-medium text-muted-foreground mb-2">Belum ada data lapangan</h3>
              <p className="text-sm text-muted-foreground/80">Silakan tambahkan data lapangan di database Supabase Anda.</p>
            </div>
          )}
        </div>
        
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/lapangan" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
            Lihat Semua Lapangan
          </Link>
        </div>
      </div>
    </section>
  );
}
