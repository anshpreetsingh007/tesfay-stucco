import { NextResponse } from "next/server";

interface QuotePayload {
  name?: string;
  email?: string;
  phone?: string;
  serviceType?: string;
  location?: string;
  details?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const serviceType = body.serviceType?.trim() || "Commercial stucco";
  const location = body.location?.trim() ?? "";
  const details = body.details?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (details.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please share a brief description of your project (at least 10 characters).",
      },
      { status: 400 },
    );
  }

  const referenceId = `TS-${Date.now().toString(36).toUpperCase()}`;

  console.info("[Quote Request]", {
    referenceId,
    name,
    email,
    phone,
    serviceType,
    location,
    details,
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    submittedAt: new Date().toISOString(),
  });
}
