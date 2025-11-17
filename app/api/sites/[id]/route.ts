import { NextResponse } from "next/server";
import { sites } from '../../../../lib/sites';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const site = sites.find((s: any) => s.id.toString() === params.id);

  if (!site) {
    return NextResponse.json({ error: "Site not found" }, { status: 404 });
  }

  return NextResponse.json(site);
}


















