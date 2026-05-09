import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: productId } = await params;
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { name, description, price, stock, categoryId, colorId, sizeIds } =
      await request.json();

    if (
      !name ||
      !price ||
      stock === undefined ||
      !categoryId ||
      !colorId ||
      !sizeIds?.length
    ) {
      return Response.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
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

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        categoryId,
        colorId,
        sizes: {
          set: [],
          connect: sizeIds.map((id: string) => ({ id })),
        },
      },
      include: {
        category: true,
        color: true,
        sizes: true,
        media: true,
      },
    });

    return Response.json(updatedProduct);
  } catch (error) {
    console.error("[PRODUCT_PUT]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: productId } = await params;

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
      return Response.json({ message: "Product not found" }, { status: 404 });
    }

    return Response.json(product);
  } catch (error) {
    console.error("[PRODUCT_GET]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
