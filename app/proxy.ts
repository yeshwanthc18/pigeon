
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow only the homepage.
  if (pathname === "/") {
    return NextResponse.next();
  }

  // Return a real HTTP 404 for every other matched route.
  return new NextResponse(
    `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>404 | Pigeon Engineering</title>
      </head>
      <body style="margin:0;background:#F5F2EC;color:#101914;font-family:Arial,sans-serif">
        <main style="min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box">
          <div>
            <p style="font-size:11px;letter-spacing:4px;color:#8A1538;text-transform:uppercase">Pigeon Engineering</p>
            <h1 style="font-size:clamp(80px,15vw,144px);margin:24px 0;font-weight:500">404</h1>
            <p style="color:#555;line-height:1.7">The page you're looking for doesn't exist.</p>
            <a href="/" style="display:inline-block;margin-top:24px;padding:15px 28px;background:#8A1538;color:white;text-decoration:none;font-size:14px">Return home</a>
          </div>
        </main>
      </body>
    </html>`,
    {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
