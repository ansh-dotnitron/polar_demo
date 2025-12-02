import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN ?? "",
});

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const subscription = await polar.subscriptions.get({ id });

    return NextResponse.json({ subscription });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch subscription" }, { status: 500 });
  }
}

