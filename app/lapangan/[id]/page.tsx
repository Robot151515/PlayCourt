import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { MapPin, Clock, Star, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function CourtDetailPage({ params }: { params: { id: string } }) {
  let court = null;
  
  try {
    court = await prisma.pc_courts.findUnique({
      where: { id: params.id },
      include: {
        pc_sports: true,
        pc_court_images: true,
        pc_reviews: true
      }
    });
  } catch (error) {
    console.error("Failed to fetch court detail", error);
  }

  // Fallback if not found in db or db error
  if (!court) {
    // We can show a fallback mock data if db is empty (for testing)
    const mockCourt = {
      id: params.id,
      name: "Lapangan Olahraga " + params.id,
      description: "Deskripsi lapangan akan ditampilkan di sini. Lapangan ini sangat bagus dan terawat.",
      location_text: "Jakarta, Indonesia",
      open_time: new Date().toISOString(),
      close_time: new Date().toISOString(),
      price_per_hour: 100000,
      pc_sports: { name: "Olahraga" },
      pc_court_images: [],
      pc_reviews: []
    };
    court = mockCourt as any;
  }

  const getRating = (reviews: any[]) => {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, rev) => acc + rev.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const images = court.pc_court_images || [];
  const primaryImage = images.find((img: any) => img.is_primary)?.image_url || 
                       images[0]?.image_url || 
                       "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1200&auto=format&fit=crop";

  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-screen bg-background pb-20">
        <div className="w-full h-[40vh] md:h-[60vh] bg-muted relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={primaryImage}
            alt={court.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container mx-auto">
              <Badge className="bg-primary text-white mb-4">{court.pc_sports?.name}</Badge>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{court.name}</h1>
              <div className="flex items-center text-white/90 gap-4 text-sm md:text-base">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {court.location_text}
                </div>
                <div className="flex items-center text-yellow-400">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {getRating(court.pc_reviews)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">Tentang Lapangan</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {court.description || "Belum ada deskripsi untuk lapangan ini."}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Informasi Tambahan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 border rounded-xl bg-card">
                    <Clock className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Jam Operasional</p>
                      <p className="text-sm text-muted-foreground">
                        Buka {new Date(court.open_time).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})} - {new Date(court.close_time).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 border rounded-xl bg-card">
                    <Phone className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Kontak</p>
                      <p className="text-sm text-muted-foreground">Hubungi untuk info lebih lanjut</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 border rounded-2xl p-6 bg-card shadow-sm">
                <h3 className="text-xl font-bold mb-4">Booking Lapangan</h3>
                <div className="mb-6">
                  <span className="text-sm text-muted-foreground">Harga</span>
                  <div className="text-3xl font-bold text-primary mt-1">
                    Rp {Number(court.price_per_hour).toLocaleString("id-ID")}
                    <span className="text-lg font-normal text-muted-foreground">/jam</span>
                  </div>
                </div>
                <Link href={`/lapangan/${court.id}/booking`} className={cn(buttonVariants({ variant: "default", size: "default" }), "w-full h-12 text-lg rounded-xl mb-3")}>
                  Booking Sekarang
                </Link>
                <p className="text-xs text-center text-muted-foreground">
                  Anda tidak akan dikenakan biaya pada tahap ini.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
