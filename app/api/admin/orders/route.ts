import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session || (session.user as any).role !== "ADMIN") {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      include: {
        items: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(orders);
  } catch (error) {
    console.error("[ADMIN_ORDERS_GET]", error);
    return Response.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
