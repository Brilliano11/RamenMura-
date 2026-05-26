import { NextResponse } from "next/server";

import { menuItems } from "@/lib/content";

export function GET() {
  return NextResponse.json({
    data: menuItems,
  });
}
