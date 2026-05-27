import fs from "fs";
import path from "path";
import prisma from "./lib/prisma";

const FIRST_FILE = path.join(__dirname, "../data/first_names.txt");
const LAST_FILE = path.join(__dirname, "../data/last_names.txt");

function readNames(file: string, fallback: string[]) {
  try {
    const raw = fs.readFileSync(file, "utf-8");
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    return lines.length ? lines : fallback;
  } catch (e) {
    return fallback;
  }
}

const fallbackFirst = ["John", "Mary", "Robert", "Patricia", "Michael", "Linda", "James", "Barbara", "William", "Elizabeth"];
const fallbackLast = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"];

const countries = ["USA", "India", "UK", "Germany", "France", "Canada", "Australia", "Brazil", "Japan", "Netherlands"];
const jobs = ["Software Engineer", "Product Manager", "Designer", "Data Scientist", "HR Manager", "Sales Executive"];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main() {
  const firstNames = readNames(FIRST_FILE, fallbackFirst);
  const lastNames = readNames(LAST_FILE, fallbackLast);

  const total = 10000;
  const batchSize = 1000;

  console.log("Seeding", total, "employees...");

  for (let i = 0; i < total; i += batchSize) {
    const batch = [];
    for (let j = 0; j < batchSize && i + j < total; j++) {
      const first = firstNames[randomInt(0, firstNames.length - 1)];
      const last = lastNames[randomInt(0, lastNames.length - 1)];
      const fullName = `${first} ${last}`;
      const jobTitle = jobs[randomInt(0, jobs.length - 1)];
      const country = countries[randomInt(0, countries.length - 1)];
      const salary = Number((randomInt(30000, 200000)).toFixed(2));
      const department = jobTitle.includes("Engineer") ? "Engineering" : jobTitle.includes("Product") ? "Product" : "Operations";
      const employmentType = "Full Time";

      batch.push({ fullName, jobTitle, country, salary, department, employmentType });
    }

    // Use createMany for performance
    await prisma.employee.createMany({ data: batch });
    console.log(`Inserted ${Math.min(i + batchSize, total)} / ${total}`);
  }

  console.log("Seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
