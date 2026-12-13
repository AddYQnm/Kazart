
import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "kazart_admin_session";
const SESSION_DURATION = 8 * 60 * 60; // 8 heures

function sign(value: string) {
  const secret = process.env.KAZART_ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("Secret de session administrateur manquant.");
  }

  return createHmac("sha256", secret)
    .update(value)
    .digest("hex");
}

export function verifyAdminPassword(password: string) {
  const expected = process.env.KAZART_ADMIN_PASSWORD;

  if (!expected || !password) return false;

  const inputBuffer = Buffer.from(password);
  const expectedBuffer = Buffer.from(expected);

  return (
    inputBuffer.length === expectedBuffer.length &&
    timingSafeEqual(inputBuffer, expectedBuffer)
  );
}

export async function createAdminSession() {
  const timestamp = Date.now().toString();
  const signature = sign(timestamp);

  const cookieStore = await cookies();

  cookieStore.set(
    COOKIE_NAME,
    `${timestamp}.${signature}`,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_DURATION,
    }
  );
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;

  if (!value) return false;

  const [timestamp, signature] = value.split(".");

  if (!timestamp || !signature) return false;

  const issuedAt = Number(timestamp);

  if (
    !Number.isSafeInteger(issuedAt) ||
    issuedAt > Date.now() ||
    Date.now() - issuedAt > SESSION_DURATION * 1000
  ) {
    return false;
  }

  const expectedSignature = sign(timestamp);

  const actual = Buffer.from(signature, "hex");
  const expected = Buffer.from(expectedSignature, "hex");

  return (
    actual.length === expected.length &&
    timingSafeEqual(actual, expected)
  );
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();

  cookieStore.delete(COOKIE_NAME);
}
