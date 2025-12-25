import { NextResponse } from "next/server";
import { crypto } from "node:crypto";
import { clerkClient } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  // 1. Verify Request Authenticity (HMAC SHA512)
  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY!)
    .update(body)
    .digest("hex");

  if (hash !== signature) {
    return new NextResponse("Invalid Signature: Unauthorized Origin", { status: 401 });
  }

  const event = JSON.parse(body);

  // 2. Process Successful Settlement
  if (event.event === "charge.success") {
    const { clerk_user_id, plan_type } = event.data.metadata;

    if (clerk_user_id) {
      const client = await clerkClient();
      
      // Update Clerk User Metadata to reflect the new Tier
      await client.users.updateUserMetadata(clerk_user_id, {
        publicMetadata: {
          tier: plan_type.toUpperCase(),
          subscriptionStatus: "ACTIVE",
          provisionedAt: new Date().toISOString()
        }
      });

      console.log(`[FISCAL] Node provisioned for User: ${clerk_user_id} | Tier: ${plan_type}`);
    }
  }

  return new NextResponse("Webhook Processed", { status: 200 });
}
