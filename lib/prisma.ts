import { PRODUCTION } from "@/utils/constants";
import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const Prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV !== PRODUCTION) {
  global.prisma = Prisma;
}
