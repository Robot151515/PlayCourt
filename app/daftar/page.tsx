import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Lock, User, Phone } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default function DaftarPage() {
  async function handleRegister(formData: FormData) {
    "use server";
    const name = (formData.get("name") as string) || "Pengguna";
    
    // Set dummy cookie
    const cookieStore = await cookies();
    cookieStore.set("user_session", name, { path: "/", maxAge: 86400 });
    
    // Dummy register: redirect directly to home
    redirect("/");
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-screen bg-background flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl border shadow-lg p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground">Buat Akun Baru</h1>
              <p className="text-muted-foreground mt-2">Bergabung dengan PlayCourt sekarang, gratis!</p>
            </div>

            {/* Form */}
            <form className="space-y-5" action={handleRegister}>
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Nama kamu"
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="email@kamu.com"
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Nomor HP
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="08xxxxxxxxxx"
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Minimal 8 karakter"
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11 text-base font-medium">
                Buat Akun
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Sudah punya akun?{" "}
              <Link href="/masuk" className="text-primary font-medium hover:underline">
                Masuk sekarang
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
