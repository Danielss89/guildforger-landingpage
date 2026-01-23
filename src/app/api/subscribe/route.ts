import { NextRequest, NextResponse } from "next/server";

const MAILERLITE_API_KEY = process.env.MAILERLITE_API_KEY;
const MAILERLITE_GROUP_ID = process.env.MAILERLITE_GROUP_ID;

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
        { status: 400 }
      );
    }

    if (!MAILERLITE_API_KEY || !MAILERLITE_GROUP_ID) {
      console.error("MailerLite credentials not configured");
      return NextResponse.json(
        { error: "Subscription service not configured" },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://connect.mailerlite.com/api/subscribers",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${MAILERLITE_API_KEY}`,
        },
        body: JSON.stringify({
          email,
          groups: [MAILERLITE_GROUP_ID],
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      console.error("MailerLite error:", error);

      // Handle already subscribed case gracefully
      if (response.status === 409 || error?.message?.includes("already")) {
        return NextResponse.json({
          success: true,
          message: "You're already on the list!"
        });
      }

      return NextResponse.json(
        { error: "Failed to subscribe. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "You're on the list! We'll notify you when we launch."
    });
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
