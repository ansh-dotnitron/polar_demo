import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN ?? "",
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const organizationId = searchParams.get("organizationId");
    const customerId = searchParams.get("customerId");
    const subscriptionId = searchParams.get("subscriptionId");

    const invoices = await polar.invoices.list({
      organizationId: organizationId ?? undefined,
      customerId: customerId ?? undefined,
      subscriptionId: subscriptionId ?? undefined,
    });

    const invoiceList = [];
    for await (const invoice of invoices) {
      invoiceList.push(invoice);
    }

    return NextResponse.json({ invoices: invoiceList });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch invoices" }, { status: 500 });
  }
}

