import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-primary tracking-tight">
                PlayCourt
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 text-sm">
              Sistem Informasi dan Reservasi Lapangan Olahraga Berbasis Web terbaik untuk menemukan dan menyewa lapangan olahraga dengan mudah.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Layanan</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Cari Lapangan</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Cara Reservasi</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Promo & Diskon</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Bantuan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Perusahaan</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Karir</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Jl. Olahraga No. 123, Jakarta
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +62 812 3456 7890
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                support@playcourt.id
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PlayCourt. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="flex items-center">Made with ❤️ in Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
