
import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import products from "../prisma/products.json" with { type: "json" };
const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
async function main() {
    await prisma.product.deleteMany();

    for (const product of products) {
        await prisma.product.create({
            data: {
                name: product.name,
                company: product.company,
                description: product.description,
                // معالجة فرق التسمية بين ملف الـ JSON والسكيما (feature vs featured)
                feature: product.featured || product.feature || false,
                image: product.image,
                price: product.price,
                clerkID: "seed_user_123",
            },
        });
    }
}
main()
    .then(async () => {
        await prisma.$disconnect();
        await pool.end();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        await pool.end();
        process.exit(1);
    });
