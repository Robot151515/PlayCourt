import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function BookingSuccessPage({ params }: { params: { id: string } }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-screen bg-background flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md text-center space-y-6">
          <div className="flex justify-center">
            <div className="h-24 w-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-500" />
            </div>
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Booking Berhasil!</h1>
            <p className="text-muted-foreground">
              Terima kasih telah memesan lapangan di PlayCourt. Detail pesanan akan segera kami proses.
            </p>
          </div>

          <div className="p-6 bg-card border rounded-2xl shadow-sm space-y-4 text-left">
            <h3 className="font-semibold border-b pb-2">Ringkasan Pesanan (Dummy)</h3>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="font-medium text-green-600">Dikonfirmasi</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">ID Lapangan</span>
              <span className="font-medium">{params.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tanggal</span>
              <span className="font-medium">Hari ini</span>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <Link href="/" className={cn(buttonVariants({ size: "lg", variant: "default" }), "w-full rounded-xl h-12")}>
              Kembali ke Beranda
            </Link>
            <Link href="/lapangan" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full rounded-xl h-12")}>
              Cari Lapangan Lain
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
