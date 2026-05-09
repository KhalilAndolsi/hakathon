import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("id");

    if (productId) {
      const product = await prisma.product.findUnique({
        where: { id: productId },
        include: {
          category: true,
          color: true,
          sizes: true,
          media: true,
        },
      });

      if (!product) {
        return Response.json(
          { message: "Product not found" },
          { status: 404 }
        );
      }

      return Response.json(product);
    }

    const products = await prisma.product.findMany({
      include: {
        category: true,
        color: true,
        sizes: true,
        media: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return Response.json(products);
  } catch (error) {
    console.error('[PRODUCTS_GET]', error);
    return Response.json(
      { message: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
