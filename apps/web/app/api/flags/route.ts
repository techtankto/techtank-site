import { NextResponse, type NextRequest } from "next/server";
import { FEATURE_FLAGS_COOKIE, isFeatureFlagKey, parseFlagOverridesCookie } from "@/constants/flags";
import { getFeatureDefaults } from "@/utils/flags";

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const action = formData.get("action");
  const response = NextResponse.redirect(`${request.nextUrl.origin}/flags`, 303);

  if (action === "reset") {
    response.cookies.delete(FEATURE_FLAGS_COOKIE);
    return response;
  }

  const key = formData.get("key");
  const rawValue = formData.get("value");

  if (typeof key !== "string" || !isFeatureFlagKey(key) || (rawValue !== "true" && rawValue !== "false")) {
    return response;
  }

  const defaults = getFeatureDefaults();
  const overrides = parseFlagOverridesCookie(request.cookies.get(FEATURE_FLAGS_COOKIE)?.value);
  const nextValue = rawValue === "true";

  if (nextValue === defaults[key]) {
    delete overrides[key];
  } else {
    overrides[key] = nextValue;
  }

  if (Object.keys(overrides).length === 0) {
    response.cookies.delete(FEATURE_FLAGS_COOKIE);
  } else {
    response.cookies.set(FEATURE_FLAGS_COOKIE, JSON.stringify(overrides), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: COOKIE_MAX_AGE_SECONDS,
    });
  }

  return response;
}
