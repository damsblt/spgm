import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const EDITOR_COOKIE = "spmg_editor";
export const EDITOR_PASSWORD_ENV = "EDITOR_PASSWORD";

const COOKIE_MAX_AGE = 60 * 60 * 12; // 12 hours

export function getEditorPassword(): string | undefined {
  const password = process.env.EDITOR_PASSWORD;
  if (password && password.length > 0) return password;
  return undefined;
}

export function editorSessionToken(password: string): string {
  return createHmac("sha256", password)
    .update("spmg-edition-v1")
    .digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  try {
    const ba = Buffer.from(a, "utf8");
    const bb = Buffer.from(b, "utf8");
    if (ba.length !== bb.length) return false;
    return timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

export function verifyEditorPassword(input: string): boolean {
  const expected = getEditorPassword();
  if (!expected) return false;
  const a = Buffer.from(input, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isEditorAuthenticated(): Promise<boolean> {
  const password = getEditorPassword();
  if (!password) return false;
  const jar = await cookies();
  const token = jar.get(EDITOR_COOKIE)?.value;
  if (!token) return false;
  return safeEqualHex(token, editorSessionToken(password));
}

export async function setEditorSession(): Promise<boolean> {
  const password = getEditorPassword();
  if (!password) return false;
  const jar = await cookies();
  jar.set(EDITOR_COOKIE, editorSessionToken(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return true;
}

export async function clearEditorSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(EDITOR_COOKIE);
}

export async function requireEditor(): Promise<void> {
  if (!(await isEditorAuthenticated())) {
    throw new Error("Édition non autorisée.");
  }
}
