import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const court = await prisma.pc_courts.findFirst({
    where: { name: 'Lapangan Futsal Utama' },
    include: { pc_court_images: true }
  });
  console.dir(court, { depth: null });
}

main().catch(console.error).finally(() => prisma.$disconnect());
