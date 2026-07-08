import { NextResponse } from "next/server";
import { getCollection, paginate } from "@/lib/db";
import { getAuth, unauthorized } from "@/lib/auth";
import type { Order } from "@/features/orders/types";

export async function GET(request: Request) {
  const auth = await getAuth(request);
  if (!auth || auth.role !== "admin") return unauthorized();

  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const orders = getCollection<Order>("orders");
  const deliveries = orders.map((order) => ({
    id: `del-${order.id.replace("order-", "")}`,
    orderId: order.id,
    driver: order.status === "order_placed" ? "Unassigned" : "Vibol Sen",
    status: order.status,
    updatedAt: order.updatedAt,
  }));

  return NextResponse.json(paginate(deliveries, page, pageSize));
}
