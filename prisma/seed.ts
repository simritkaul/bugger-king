import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const DEFAULT_ROOT_CAUSES = [
  "CONFIG_ERROR",
  "LOGIC_ERROR",
  "DATA_VALIDATION",
  "RUSHED_CHANGE",
  "COPY_PASTE",
  "UNCLEAR_REQUIREMENT",
  "DEPENDENCY_UPDATE",
  "EDGE_CASE",
];

const main = async () => {
  for (const rcLabel of DEFAULT_ROOT_CAUSES) {
    await prisma.rootCause.upsert({
      where: { rcLabel },
      update: {},
      create: { rcLabel, builtin: true },
    });
  }
};

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => await prisma.$disconnect());
