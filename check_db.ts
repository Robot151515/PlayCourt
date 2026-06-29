import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const courts = await prisma.pc_courts.findMany({
    include: { pc_sports: true }
  });
  console.dir(courts, { depth: null });
}

main().catch(console.error).finally(() => prisma.$disconnect());
