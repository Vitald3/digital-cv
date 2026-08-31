import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.project.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.link.deleteMany();
  await prisma.profile.deleteMany();

  // Create Profile
  const profile = await prisma.profile.create({
    data: {
      name: 'Vitald3 (Backend Developer)',
      description: 'Experienced TypeScript backend developer focusing on NestJS, Prisma, and GraphQL. Passionate about building robust APIs.',
      links: {
        create: [
          { name: 'GitHub', url: 'https://github.com/vitald3' },
          { name: 'LinkedIn', url: 'https://linkedin.com/in/vitald3' }
        ]
      },
      skills: {
        create: [
          { name: 'TypeScript' },
          { name: 'Node.js' },
          { name: 'NestJS' },
          { name: 'Prisma' },
          { name: 'GraphQL' },
          { name: 'Docker' },
          { name: 'PostgreSQL' },
        ]
      },
      experience: {
        create: [
          {
            company: 'Tech Solutions Inc.',
            position: 'Senior Backend Developer',
            startDate: '2021-01',
            endDate: '2026-08',
            achievements: 'Designed and implemented microservices using NestJS. Improved DB performance by 40% with Prisma optimizations.'
          },
          {
            company: 'Web Studio LLC',
            position: 'Backend Developer',
            startDate: '2019-03',
            endDate: '2020-12',
            achievements: 'Developed REST and GraphQL APIs for various client projects.'
          }
        ]
      },
      projects: {
        create: [
          {
            name: 'Digital Business Card',
            url: 'https://github.com/vitald3/digital-cv'
          },
          {
            name: 'E-commerce API',
            url: 'https://github.com/vitald3/ecommerce-api'
          }
        ]
      }
    }
  });

  console.log('Seed successful. Profile ID:', profile.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
