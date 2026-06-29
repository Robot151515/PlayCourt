import Link from "next/link";
import { cookies } from "next/headers";
import { User, LogOut } from "lucide-react";

export async function Navbar() {
  const cookieStore = await cookies();
  const userSession = cookieStore.get("user_session")?.value;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary tracking-tight">
                PlayCourt
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">
              Beranda
            </Link>
            <Link href="/lapangan" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Cari Lapangan
            </Link>
            <Link href="/bantuan" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Bantuan
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {userSession ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm font-medium text-foreground">
                  <User className="h-4 w-4" />
                  <span>Hai, {userSession}</span>
                </div>
                <Link
                  href="/keluar"
                  className="inline-flex items-center justify-center rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Keluar
                </Link>
              </div>
            ) : (
              <>
                <Link
                  href="/masuk"
                  className="inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:text-primary/90 hover:bg-primary/10 transition-all"
                >
                  Masuk
                </Link>
                <Link
                  href="/daftar"
                  className="inline-flex items-center justify-center rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/80"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center gap-2">
            {userSession ? (
              <>
                <span className="text-sm font-medium mr-2 truncate max-w-[100px]">{userSession}</span>
                <Link href="/keluar" className="inline-flex items-center justify-center rounded-lg border px-2.5 py-1 text-sm font-medium hover:bg-muted transition-all">
                  Keluar
                </Link>
              </>
            ) : (
              <>
                <Link href="/masuk" className="inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-sm font-medium text-primary hover:bg-primary/10 transition-all">
                  Masuk
                </Link>
                <Link href="/daftar" className="inline-flex items-center justify-center rounded-lg border border-transparent bg-primary px-2.5 py-1 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/80">
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
