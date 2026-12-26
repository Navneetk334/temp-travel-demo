import { PrismaClient, VehicleStatus } from "@prisma/client";

const STAGING_PROJECT_REF = "omhhuocospvpedlfwymi";
const ALLOWED_STAGING_HOSTS = new Set([
  "aws-0-eu-west-1.pooler.supabase.com",
  `db.${STAGING_PROJECT_REF}.supabase.co`,
]);

function assertStagingDatabaseTarget(): void {
  const rawUrl = process.env.DATABASE_URL?.trim();
  if (!rawUrl) {
    throw new Error("This script only permits the designated staging database: DATABASE_URL is missing or empty.");
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("This script only permits the designated staging database: DATABASE_URL could not be parsed.");
  }

  if (parsed.protocol !== "postgresql:" && parsed.protocol !== "postgres:") {
    throw new Error("This script only permits the designated staging database: unsupported database protocol.");
  }

  if (!ALLOWED_STAGING_HOSTS.has(parsed.hostname)) {
    throw new Error("This script only permits the designated staging database: unexpected database host.");
  }

  let decodedUsername = "";
  try {
    decodedUsername = decodeURIComponent(parsed.username);
  } catch {
    throw new Error("This script only permits the designated staging database: malformed database user.");
  }

  if (!decodedUsername.endsWith(`.${STAGING_PROJECT_REF}`)) {
    throw new Error("This script only permits the designated staging database: unexpected project reference.");
  }
}

async function main() {
  assertStagingDatabaseTarget();

  const prisma = new PrismaClient();
  try {
    const sedan = await prisma.vehicleCategory.upsert({
      where: { slug: "sedan" },
      update: {
        name: "Sedan",
        description: "Executive and compact chauffeur-driven sedans for corporate and airport travel.",
        imageUrl: "/images/hero-cover.png",
      },
      create: {
        name: "Sedan",
        slug: "sedan",
        description: "Executive and compact chauffeur-driven sedans for corporate and airport travel.",
        imageUrl: "/images/hero-cover.png",
        baseHourlyRate: "1500.00",
        baseKmsRate: "15.00",
        extraHrRate: "200.00",
        extraKmRate: "15.00",
        outstationKmRate: "15.00",
      },
    });

    const suv = await prisma.vehicleCategory.upsert({
      where: { slug: "suv" },
      update: {
        name: "SUV",
        description: "Spacious commercial SUVs for group corporate transit and outstation travel.",
        imageUrl: "/images/fleet-suv.png",
      },
      create: {
        name: "SUV",
        slug: "suv",
        description: "Spacious commercial SUVs for group corporate transit and outstation travel.",
        imageUrl: "/images/fleet-suv.png",
        baseHourlyRate: "2200.00",
        baseKmsRate: "22.00",
        extraHrRate: "300.00",
        extraKmRate: "22.00",
        outstationKmRate: "22.00",
      },
    });

    const sampleVehicles = [
      {
        registrationNumber: "DL01STG001",
        make: "Maruti Suzuki",
        model: "Swift Dzire",
        categoryId: sedan.id,
        subCategory: "Compact",
        capacity: 4,
        fuelType: "CNG",
        transmission: "MANUAL",
        imageUrl: "/images/hero-cover.png",
        perKmRate: "14.00",
        baseDailyRate: "2400.00",
        extraKmRate: "14.00",
        extraHrRate: "180.00",
        status: VehicleStatus.AVAILABLE,
        isFeatured: true,
      },
      {
        registrationNumber: "DL01STG002",
        make: "Honda",
        model: "City",
        categoryId: sedan.id,
        subCategory: "Executive",
        capacity: 4,
        fuelType: "PETROL",
        transmission: "AUTOMATIC",
        imageUrl: "/images/hero-cover.png",
        perKmRate: "18.00",
        baseDailyRate: "3200.00",
        extraKmRate: "18.00",
        extraHrRate: "250.00",
        status: VehicleStatus.AVAILABLE,
        isFeatured: false,
      },
      {
        registrationNumber: "DL01STG003",
        make: "Toyota",
        model: "Innova Crysta",
        categoryId: suv.id,
        subCategory: "Mid-Premium",
        capacity: 7,
        fuelType: "DIESEL",
        transmission: "MANUAL",
        imageUrl: "/images/fleet-suv.png",
        perKmRate: "22.00",
        baseDailyRate: "4000.00",
        extraKmRate: "22.00",
        extraHrRate: "300.00",
        status: VehicleStatus.AVAILABLE,
        isFeatured: true,
      },
      {
        registrationNumber: "DL01STG004",
        make: "Maruti Suzuki",
        model: "Ertiga",
        categoryId: suv.id,
        subCategory: "Subcompact/Urban",
        capacity: 6,
        fuelType: "CNG",
        transmission: "MANUAL",
        imageUrl: "/images/fleet-suv.png",
        perKmRate: "17.00",
        baseDailyRate: "3000.00",
        extraKmRate: "17.00",
        extraHrRate: "220.00",
        status: VehicleStatus.AVAILABLE,
        isFeatured: false,
      },
    ];

    for (const v of sampleVehicles) {
      await prisma.fleetVehicle.upsert({
        where: { registrationNumber: v.registrationNumber },
        update: {
          make: v.make,
          model: v.model,
          categoryId: v.categoryId,
          subCategory: v.subCategory,
          capacity: v.capacity,
          fuelType: v.fuelType,
          transmission: v.transmission,
          imageUrl: v.imageUrl,
          perKmRate: v.perKmRate,
          baseDailyRate: v.baseDailyRate,
          extraKmRate: v.extraKmRate,
          extraHrRate: v.extraHrRate,
          status: v.status,
          isFeatured: v.isFeatured,
        },
        create: v,
      });
    }

    console.log(
      `Staging fleet upsert complete: 2 categories (${sedan.slug}, ${suv.slug}), ${sampleVehicles.length} vehicles.`
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Staging fleet seed failed:", err instanceof Error ? err.message : "Unknown error");
  process.exit(1);
});
