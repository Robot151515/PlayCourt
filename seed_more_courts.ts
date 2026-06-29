import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const sports = await prisma.pc_sports.findMany();
  
  const sportMap = sports.reduce((acc, s) => {
    acc[s.name.toLowerCase()] = s.id;
    return acc;
  }, {} as Record<string, string>);

  const newCourts = [
    // Badminton
    {
      sport_id: sportMap['badminton'],
      name: 'GOR Bulutangkis Senayan',
      description: 'GOR Badminton luas dengan 4 lapangan karpet standar BWF.',
      location_text: 'Jakarta Selatan',
      price_per_hour: 120000,
      open_time: new Date('1970-01-01T08:00:00Z'),
      close_time: new Date('1970-01-01T22:00:00Z'),
    },
    {
      sport_id: sportMap['badminton'],
      name: 'Arena Badminton Cempaka',
      description: 'Arena badminton yang nyaman dan ber-AC.',
      location_text: 'Jakarta Pusat',
      price_per_hour: 150000,
      open_time: new Date('1970-01-01T06:00:00Z'),
      close_time: new Date('1970-01-01T23:00:00Z'),
    },
    // Basket
    {
      sport_id: sportMap['basket'],
      name: 'Lapangan Basket Outdoor GBK',
      description: 'Lapangan basket outdoor dengan fasilitas lengkap.',
      location_text: 'Jakarta Pusat',
      price_per_hour: 250000,
      open_time: new Date('1970-01-01T06:00:00Z'),
      close_time: new Date('1970-01-01T18:00:00Z'),
    },
    {
      sport_id: sportMap['basket'],
      name: 'Indoor Basketball Arena',
      description: 'Arena basket indoor untuk pertandingan profesional.',
      location_text: 'Jakarta Barat',
      price_per_hour: 350000,
      open_time: new Date('1970-01-01T08:00:00Z'),
      close_time: new Date('1970-01-01T22:00:00Z'),
    },
    // Tenis
    {
      sport_id: sportMap['tenis'],
      name: 'Lapangan Tenis Kemang',
      description: 'Lapangan tenis eksklusif di kawasan Kemang.',
      location_text: 'Jakarta Selatan',
      price_per_hour: 200000,
      open_time: new Date('1970-01-01T07:00:00Z'),
      close_time: new Date('1970-01-01T20:00:00Z'),
    },
    {
      sport_id: sportMap['tenis'],
      name: 'Bintaro Tennis Club',
      description: 'Klub tenis dengan 3 lapangan berstandar internasional.',
      location_text: 'Tangerang Selatan',
      price_per_hour: 180000,
      open_time: new Date('1970-01-01T06:00:00Z'),
      close_time: new Date('1970-01-01T21:00:00Z'),
    },
    // Voli
    {
      sport_id: sportMap['voli'],
      name: 'GOR Voli Patriot',
      description: 'GOR khusus voli dengan tribun penonton.',
      location_text: 'Bekasi',
      price_per_hour: 150000,
      open_time: new Date('1970-01-01T08:00:00Z'),
      close_time: new Date('1970-01-01T20:00:00Z'),
    },
    // Futsal (Adding more just in case)
    {
      sport_id: sportMap['futsal'],
      name: 'Futsal Champion Kuningan',
      description: 'Futsal rumput sintetis terbaik di Kuningan.',
      location_text: 'Jakarta Selatan',
      price_per_hour: 200000,
      open_time: new Date('1970-01-01T08:00:00Z'),
      close_time: new Date('1970-01-01T23:00:00Z'),
    }
  ];

  for (const court of newCourts) {
    if (!court.sport_id) continue;
    await prisma.pc_courts.create({
      data: court
    });
  }
  console.log("Added new courts successfully!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
