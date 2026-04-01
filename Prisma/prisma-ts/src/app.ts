import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

main();

async function main() {

    await prisma.product.create({
        data: {
            name: "Product 1",
            price: 100.99,
            stock: true
        }
    });

    console.log(await prisma.product.findMany());

}