import { NextResponse } from "next/server";
import type { ContactMessage } from "@/types/order";
import { notifyContactEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const msg: ContactMessage = {
      id: `C-${Date.now()}`,
      name: String(body.name ?? "").trim(),
      email: String(body.email ?? "").trim(),
      phone: String(body.phone ?? "").trim(),
      subject: String(body.subject ?? "").trim(),
      message: String(body.message ?? "").trim(),
      createdAt: new Date().toISOString(),
    };

    if (!msg.name || !msg.email || !msg.subject || !msg.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const emailResult = await notifyContactEmail(msg);
    if (!emailResult.success) {
      console.error("[contact:email:failed]", emailResult.error);
      return NextResponse.json(
        {
          error:
            emailResult.error ??
            "Your message could not be sent right now. Please email rdbyreina@gmail.com.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ ok: true, id: msg.id });
  } catch (error) {
    console.error("[contact:failed]", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
