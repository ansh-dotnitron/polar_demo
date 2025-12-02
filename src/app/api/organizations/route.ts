import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN ?? "",
});

export async function GET() {
  try {
    const organizations = await polar.organizations.list();

    const orgList = [];
    for await (const org of organizations) {
      orgList.push(org);
    }

    return NextResponse.json({ organizations: orgList });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch organizations" }, { status: 500 });
  }
}

