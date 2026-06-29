import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.pc_court_images.updateMany({
    where: {
      image_url: 'https://images.unsplash.com/photo-1536122985607-4fea0071728d?q=80&w=600&auto=format&fit=crop'
    },
    data: {
      image_url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop'
    }
  });
  console.log("Image updated!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
