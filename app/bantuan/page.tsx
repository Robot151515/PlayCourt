import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HelpCircle, MessageCircle, BookOpen, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Bagaimana cara memesan lapangan?",
    answer: "Pilih lapangan yang diinginkan, klik tombol 'Detail', lalu pilih tanggal dan jam yang tersedia. Selesaikan pembayaran dan booking kamu dikonfirmasi!",
  },
  {
    question: "Apakah bisa membatalkan pemesanan?",
    answer: "Ya, kamu bisa membatalkan pemesanan maksimal 24 jam sebelum jadwal bermain untuk mendapat pengembalian dana penuh.",
  },
  {
    question: "Metode pembayaran apa yang tersedia?",
    answer: "Kami menerima transfer bank, e-wallet (GoPay, OVO, DANA), dan kartu kredit/debit.",
  },
  {
    question: "Apakah ada biaya tambahan?",
    answer: "Tidak ada biaya tersembunyi. Harga yang tertera sudah final termasuk semua biaya penggunaan fasilitas dasar.",
  },
  {
    question: "Bagaimana jika lapangan tutup mendadak?",
    answer: "Kamu akan mendapat notifikasi dan pengembalian dana penuh jika lapangan tutup mendadak di waktu yang sudah dipesan.",
  },
  {
    question: "Apakah PlayCourt tersedia di seluruh Indonesia?",
    answer: "Saat ini kami beroperasi di Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Kami terus berkembang ke kota-kota lain!",
  },
];

export default function BantuanPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary/5 border-b py-12 text-center">
          <div className="container mx-auto px-4">
            <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-foreground mb-2">Pusat Bantuan</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Ada pertanyaan? Kami siap membantu kamu! Temukan jawaban di bawah atau hubungi tim kami.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <div className="bg-card border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <MessageCircle className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-4">Respon dalam hitungan menit</p>
              <Link href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}>
                Mulai Chat
              </Link>
            </div>
            <div className="bg-card border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Telepon</h3>
              <p className="text-sm text-muted-foreground mb-4">Senin–Sabtu, 08.00–20.00</p>
              <Link href="tel:+6281234567890" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}>
                +62 812 3456 7890
              </Link>
            </div>
            <div className="bg-card border rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Email Kami</h3>
              <p className="text-sm text-muted-foreground mb-4">Dibalas dalam 1×24 jam</p>
              <Link href="mailto:support@playcourt.id" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}>
                support@playcourt.id
              </Link>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Pertanyaan yang Sering Ditanyakan</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-card border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Masih butuh bantuan lebih lanjut?</p>
            <a href="mailto:support@playcourt.id" className="inline-flex items-center justify-center rounded-lg border border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/80">
              Hubungi Kami
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
