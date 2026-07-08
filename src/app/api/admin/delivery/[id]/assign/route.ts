import { NextResponse } from "next/server";
import { getCollection, saveCollection } from "@/lib/db";
import { getAuth, unauthorized } from "@/lib/auth";
import type { Order } from "@/features/orders/types";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuth(request);
  if (!auth || auth.role !== "admin") return unauthorized();

  const { id } = await params;
  const body = (await request.json()) as { driver?: string };

  const orders = getCollection<Order>("orders");
  const deliveryId = id.replace("del-", "order-");
  const order = orders.find((o) => o.id === deliveryId);
  if (!order) {
    return NextResponse.json({ message: "Delivery not found", status: 404 }, { status: 404 });
  }

  if (body?.driver) {
    order.updatedAt = new Date().toISOString();
    saveCollection("orders", orders);
  }

  return NextResponse.json({
    data: {
      id,
      orderId: deliveryId,
      driver: body?.driver ?? "Unassigned",
      status: order.status,
      updatedAt: order.updatedAt,
    },
  });
}
