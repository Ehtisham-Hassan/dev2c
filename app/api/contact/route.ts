import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // TODO: When PostgreSQL is configured, uncomment below:
    // const { prisma } = await import("@/lib/db");
    // await prisma.contact.create({
    //   data: { name, email, company, service, message },
    // });

    // For now — log and return success (replace with DB call above)
    console.log("New contact inquiry:", { name, email, company, service, message });

    return NextResponse.json(
      { message: "Your message has been received! We'll reply within 24 hours." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
