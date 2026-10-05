import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  if (request.headers.get("host")?.split(":")[0] === "pay.ajaydevelops.in") {
    return NextResponse.rewrite(new URL("/pay", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
