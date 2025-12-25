import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Define the private technical perimeter
const isProtectedRoute = createRouteMatcher([
  '/docs(.*)',
  '/dashboard(.*)',
  '/api/neural(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    // Intercept and verify identity for protected nodes
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Optimized matcher to exclude internal assets and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always execute for API and TRPC routes
    '/(api|trpc)(.*)',
  ],
};
