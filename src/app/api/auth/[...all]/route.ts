import { NextRequest, NextResponse } from "next/server";

const DEMO_USERS = [
  { id: "1", name: "Admin Djem's Stay", email: "admin@djemsstay.com", password: "admin123", image: null },
];

const COOKIE_NAME = "djem-session";
const MAX_AGE = 60 * 60 * 24 * 7;

function setSessionCookie(res: NextResponse, session: object, rememberMe = false) {
  res.cookies.set(COOKIE_NAME, encodeURIComponent(JSON.stringify(session)), {
    httpOnly: false,
    path: "/",
    maxAge: rememberMe ? MAX_AGE : undefined,
    sameSite: "lax",
  });
}

export async function GET() {
  return NextResponse.json({ message: "Auth API ready" });
}

export async function POST(req: NextRequest) {
  const url = req.nextUrl.pathname;
  const body = await req.json();

  // better-auth appelle /api/auth/sign-in/email
  if (url.endsWith("sign-in/email") || url.endsWith("sign-in")) {
    const user = DEMO_USERS.find((u) => u.email === body.email && u.password === body.password);
    if (!user) {
      return NextResponse.json({ message: "Email ou mot de passe incorrect" }, { status: 401 });
    }
    const session = {
      user: { id: user.id, name: user.name, email: user.email, image: user.image },
      session: { id: crypto.randomUUID(), expiresAt: new Date(Date.now() + MAX_AGE * 1000).toISOString() },
    };
    const res = NextResponse.json(session);
    setSessionCookie(res, session, body.rememberMe);
    return res;
  }

  if (url.endsWith("sign-up/email") || url.endsWith("sign-up")) {
    const exists = DEMO_USERS.find((u) => u.email === body.email);
    if (exists) return NextResponse.json({ message: "Cet email est déjà utilisé" }, { status: 400 });
    const newUser = { id: crypto.randomUUID(), name: body.name, email: body.email, password: body.password, image: null };
    DEMO_USERS.push(newUser);
    const session = {
      user: { id: newUser.id, name: newUser.name, email: newUser.email, image: null },
      session: { id: crypto.randomUUID(), expiresAt: new Date(Date.now() + MAX_AGE * 1000).toISOString() },
    };
    const res = NextResponse.json(session);
    setSessionCookie(res, session);
    return res;
  }

  if (url.endsWith("sign-out")) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
    return res;
  }

  return NextResponse.json({ message: "Not found" }, { status: 404 });
}

export async function PATCH(req: NextRequest) {
  const cookieVal = req.cookies.get(COOKIE_NAME)?.value;
  if (!cookieVal) return NextResponse.json({ message: "Non authentifié" }, { status: 401 });
  const session = JSON.parse(decodeURIComponent(cookieVal));
  const body = await req.json();
  if (body.image !== undefined) session.user.image = body.image;
  if (body.name !== undefined) session.user.name = body.name;
  const res = NextResponse.json(session);
  setSessionCookie(res, session, true);
  return res;
}
