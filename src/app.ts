import fastify from 'fastify';
import { PrismaClient } from 'generated/prisma';

export const app = fastify();

const prisma = new PrismaClient();

prisma.user.create({
  data: {
    name: 'Wilian Brito',
    email: 'wilianbpk@gmail.com',
  },
});
