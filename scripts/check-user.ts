import { PrismaClient } from '../src/generated/prisma';

async function main() {
  const prisma = new PrismaClient();
  const user = await prisma.user.findFirst({
    where: { email: 'barrospedro365@gmail.com' }
  });
  console.log('User in internal DB:', user);
  await prisma.$disconnect();
}

main();
