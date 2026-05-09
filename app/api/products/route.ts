import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { name, description, price, stock, categoryId, colorId, sizeIds, imageUrl, imageKitFileId } =
      await request.json();

    if (!name || !price || stock === undefined || !categoryId || !colorId || !sizeIds?.length || !imageUrl) {
      return Response.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        categoryId,
        colorId,
        createdById: session.user.id,
        sizes: {
          connect: sizeIds.map((id: string) => ({ id })),
        },
        media: {
          create: {
            url: imageUrl,
            imageKitFileId,
          },
        },
      },
    });

    return Response.json(product, { status: 201 });
  } catch (error) {
    console.error("[PRODUCTS_POST]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("id");

    if (!productId) {
      return Response.json({ message: "Product ID is required" }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return Response.json({ message: "Product not found" }, { status: 404 });
    }

    if (product.createdById !== session.user.id) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    await prisma.product.delete({
      where: { id: productId },
    });

    return Response.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("[PRODUCTS_DELETE]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}