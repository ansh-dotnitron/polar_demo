import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN ?? "",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const checkout = await polar.checkouts.create({
      products: body.products,
      successUrl: process.env.SUCCESS_URL,
    });

    return NextResponse.json({ url: checkout.url });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
