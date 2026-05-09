import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [sizes, colors, categories] = await Promise.all([
      prisma.size.findMany({ orderBy: { name: "asc" } }),
      prisma.color.findMany({ orderBy: { name: "asc" } }),
      prisma.category.findMany({ orderBy: { name: "asc" } }),
    ]);

    return Response.json({ sizes, colors, categories });
  } catch (error) {
    console.error("[PRODUCT_OPTIONS]", error);
    return Response.json({ error: "Failed to fetch options" }, { status: 500 });
  }
}
