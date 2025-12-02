import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN ?? "",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const webhook = await polar.webhooks.create({
      url: body.url,
      events: body.events,
      organizationId: body.organizationId,
    });

    return NextResponse.json({ webhook });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create webhook" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const organizationId = searchParams.get("organizationId");

    const webhooks = await polar.webhooks.list({
      organizationId: organizationId ?? undefined,
    });

    const webhookList = [];
    for await (const webhook of webhooks) {
      webhookList.push(webhook);
    }

    return NextResponse.json({ webhooks: webhookList });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch webhooks" }, { status: 500 });
  }
}

