import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });

    if (!order) {
      return Response.json({ message: "Order not found" }, { status: 404 });
    }

    if (order.userId !== session.user.id) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    return Response.json(order);
  } catch (error) {
    console.error("[ORDER_GET]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session || session.user.role !== "ADMIN") {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { status } = await request.json();

    if (!status) {
      return Response.json(
        { message: "Status is required" },
        { status: 400 }
      );
    }

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: { items: true },
    });

    return Response.json(order);
  } catch (error) {
    console.error("[ORDER_PATCH]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
