import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId } = await auth();
  
  // Guard: Ensure user is authenticated before allowing fiscal ingress
  if (!userId) {
    return new NextResponse("Unauthorized: Identity required for billing", { status: 401 });
  }

  try {
    const { plan } = await req.json();
    const amount = plan === "pro" ? 12000000 : 5000000; // Amounts in kobo (NGN)

    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: (await auth()).sessionClaims?.email, // Optional: pull from session claims
        amount,
        metadata: {
          clerk_user_id: userId,
          plan_type: plan,
        },
        callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session=success`,
      }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
