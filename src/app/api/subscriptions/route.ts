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

    const subscriptions = await polar.subscriptions.list({
      organizationId: organizationId ?? undefined,
      customerId: customerId ?? undefined,
    });

    const subscriptionList = [];
    for await (const subscription of subscriptions) {
      subscriptionList.push(subscription);
    }

    return NextResponse.json({ subscriptions: subscriptionList });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch subscriptions" }, { status: 500 });
  }
}

