import { Card, CardContent } from "@/components/ui/card";
import { Activity, Circle, Target, Trophy, HelpCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

const iconMap: Record<string, any> = {
  Circle: Circle,
  Activity: Activity,
  Target: Target,
  Trophy: Trophy,
};

const colorMap = [
  { color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/20" },
  { color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/20" },
  { color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/20" },
  { color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/20" },
];

export async function CategoriesSection() {
  let sports: any[] = [];
  
  try {
    sports = await prisma.pc_sports.findMany({
      take: 4,
    });
  } catch (error) {
    console.error("Failed to fetch sports from database", error);
  }

  // Fallback to dummy data if DB is empty or fails
  const displayCategories = sports.length > 0 ? sports.map((sport, index) => {
    const colorTheme = colorMap[index % colorMap.length];
    return {
      id: sport.id,
      name: sport.name,
      icon: sport.icon_name && iconMap[sport.icon_name] ? iconMap[sport.icon_name] : HelpCircle,
      ...colorTheme
    };
  }) : [
    { id: '1', name: "Futsal", icon: Circle, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/20" },
    { id: '2', name: "Basket", icon: Activity, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/20" },
    { id: '3', name: "Badminton", icon: Target, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/20" },
    { id: '4', name: "Tenis", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/20" },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Kategori Olahraga</h2>
          <p className="mt-4 text-muted-foreground">Pilih olahraga favoritmu dan temukan lapangan terbaik.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {displayCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link key={cat.id} href={`/lapangan?category=${cat.name}`} className="block">
                <Card className="group cursor-pointer hover:border-primary transition-all duration-300 hover:shadow-md h-full">
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-4">
                    <div className={`p-4 rounded-full ${cat.bg} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${cat.color}`} />
                    </div>
                    <h3 className="font-semibold text-lg">{cat.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
