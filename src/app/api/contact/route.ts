import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  type?: string;
  message?: string;
};

export async function POST(req: Request) {
  const body = (await req.json()) as ContactPayload;

  if (!body.name || !body.email) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  // Replace this with your email provider / CRM integration.
  return NextResponse.json({
    ok: true,
    received: {
      name: body.name,
      email: body.email,
      type: body.type ?? "",
      message: body.message ?? "",
    },
  });
}
