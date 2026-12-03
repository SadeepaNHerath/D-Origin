import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const COOKIE_NAME = "dorigin_admin_session";
const EXPECTED_PASSCODE = process.env.ADMIN_PASSCODE || "dorigin2026";

export async function GET() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return NextResponse.json({ authenticated: token === "valid" });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { passcode?: string };
    if (!body.passcode || body.passcode !== EXPECTED_PASSCODE) {
      return NextResponse.json(
        { error: "Incorrect organizer passcode." },
        { status: 401 },
      );
    }

    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(COOKIE_NAME, "valid", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(COOKIE_NAME);
  return response;
}
