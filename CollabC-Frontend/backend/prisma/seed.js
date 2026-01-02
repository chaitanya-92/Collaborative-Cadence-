import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.lyric.deleteMany();
  await prisma.beat.deleteMany();
  await prisma.artist.deleteMany();
  await prisma.user.deleteMany();

  // Create demo user
  const hashedPassword = await bcrypt.hash("password123", 10);
  const user = await prisma.user.create({
    data: {
      email: "demo@collabc.com",
      password: hashedPassword,
      name: "Demo User",
      role: "artist",
    },
  });

  // Seed artists
  const artists = await prisma.artist.createMany({
    data: [
      { name: "Ava Rivers", genre: "Pop", bio: "Pop sensation" },
      { name: "Noah Hale", genre: "Hip-Hop", bio: "Hip-hop virtuoso" },
      { name: "Luna Sky", genre: "Electronic", bio: "Electronic pioneer" },
      { name: "Milo Reed", genre: "Indie", bio: "Indie rock rebel" },
    ],
  });

  // Seed beats
  const beats = await prisma.beat.createMany({
    data: [
      {
        title: "Midnight Groove",
        bpm: 90,
        producer: "BeatSmith",
        userId: user.id,
      },
      {
        title: "Sunrise Bounce",
        bpm: 100,
        producer: "TempoPro",
        userId: user.id,
      },
      {
        title: "Neon Dreams",
        bpm: 110,
        producer: "SynthWave King",
        userId: user.id,
      },
    ],
  });

  // Seed lyrics
  const lyrics = await prisma.lyric.createMany({
    data: [
      {
        title: "Lost in Sound",
        artist: "Ava Rivers",
        description: "A dreamy chorus about being lost in the music.",
        userId: user.id,
      },
      {
        title: "City Lights",
        artist: "Noah Hale",
        description: "An energetic verse about late nights and bright lights.",
        userId: user.id,
      },
      {
        title: "Echoes of Tomorrow",
        artist: "Luna Sky",
        description: "Reflective lyrics on hope and the future.",
        userId: user.id,
      },
    ],
  });

  console.log("✅ Database seeded successfully");
  console.log("📝 Demo user: demo@collabc.com / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
