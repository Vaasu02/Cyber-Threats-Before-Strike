import { PrismaClient } from '@prisma/client';

class Database {
  private static instance: PrismaClient;

  private constructor() { }

  public static getInstance(): PrismaClient {
    if (!Database.instance) {
      Database.instance = new PrismaClient({
        datasourceUrl: process.env.DATABASE_URL
      });
    }
    return Database.instance;
  }
}

// Global scope check for Next.js hot reloading in development
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const db = globalForPrisma.prisma || Database.getInstance();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;
