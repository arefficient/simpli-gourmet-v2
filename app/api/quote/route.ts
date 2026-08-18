import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const {
      name,
      email,
      phone,
      eventDate,
      guestCount,
      packageLabel,
      estimatedPrice,
      dietaryRestrictions,
      dietaryOther,
      message,
    } = data;

    const dietaryList =
      [...(dietaryRestrictions || []), dietaryOther].filter(Boolean).join(", ") ||
      "None specified";

        // Notify Chef Simpli
    await resend.emails.send({
      from: "Simpli Gourmet Quotes <onboarding@resend.dev>",
      to: process.env.NOTIFICATION_EMAIL as string,
      replyTo: email,
      subject: `New Quote Request from ${name}`,
      html: `
        <h2>New Event Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Event Date:</strong> ${eventDate}</p>
        <p><strong>Package:</strong> ${packageLabel}</p>
        <p><strong>Guest Count:</strong> ${guestCount}</p>
        <p><strong>Estimated Price:</strong> ${estimatedPrice ? `$${estimatedPrice}` : "Custom quote requested"}</p>
        <p><strong>Dietary Restrictions:</strong> ${dietaryList}</p>
        <p><strong>Message:</strong><br/>${message || "None provided"}</p>
      `,
    });

    // Confirm receipt to the customer
    await resend.emails.send({
      from: "Simpli Gourmet <onboarding@resend.dev>",
      to: email,
      subject: "We've received your quote request!",
      html: `
        <h2>Thank you, ${name}!</h2>
        <p>Chef Simpli's concierge team has received your inquiry for your event on ${eventDate}. We'll be in touch within 24 hours.</p>
        <p><strong>Your request summary:</strong></p>
        <p><strong>Package:</strong> ${packageLabel}</p>
        <p><strong>Guest Count:</strong> ${guestCount}</p>
        <p><strong>Dietary Restrictions:</strong> ${dietaryList}</p>
        <p>If you have any questions in the meantime, feel free to reply directly to this email.</p>
      `,
    });

    return NextResponse.json({ success: true });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Quote email error:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}