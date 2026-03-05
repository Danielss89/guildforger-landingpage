import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.MAILERLITE_API_KEY;
    const groupId = process.env.MAILERLITE_GROUP_ID;

    if (!apiKey || !groupId) {
      console.error("MailerLite credentials not configured", {
        hasApiKey: !!apiKey,
        hasGroupId: !!groupId,
      });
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
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          email,
          groups: [groupId],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("MailerLite error:", response.status, data);

      // Handle already subscribed case gracefully
      if (response.status === 409 || data?.message?.includes("already")) {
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
    console.error("Subscribe error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
