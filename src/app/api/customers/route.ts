import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN ?? "",
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const organizationId = searchParams.get("organizationId");

    const customers = await polar.customers.list({
      organizationId: organizationId ?? undefined,
    });

    const customerList = [];
    for await (const customer of customers) {
      customerList.push(customer);
    }

    return NextResponse.json({ customers: customerList });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
  }
}

