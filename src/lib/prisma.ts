import { PrismaClient } from '@/generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function normalizeConnectionString(raw: string): string {
  try {
    const url = new URL(raw);
    const mode = url.searchParams.get('sslmode')?.toLowerCase();
    if (mode && ['prefer', 'require', 'verify-ca'].includes(mode) && !url.searchParams.has('uselibpqcompat')) {
      url.searchParams.set('sslmode', 'verify-full');
      return url.toString();
    }
  } catch {
    // Keep original string if not a standard URL.
  }
  return raw;
}

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    // Return a dummy during build without a DB — pages should be dynamic
    const adapter = new PrismaPg({ connectionString: 'postgresql://localhost/placeholder' });
    return new PrismaClient({ adapter });
  }
  const adapter = new PrismaPg({ connectionString: normalizeConnectionString(connectionString) });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
