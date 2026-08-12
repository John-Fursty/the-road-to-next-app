"use server";

import { cookies } from "next/headers";

const DEFAULT_EXPIRATION = {
  SHORT: 60 * 15, // 15 minutes
  MEDIUM: 60 * 60 * 24, // 1 day
  LONG: 60 * 60 * 24 * 7, // 7 days
  SESSION: undefined,
};

type CookieOptions = {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "lax" | "strict" | "none";
  path?: string;
  maxAge?: number;
  expires?: Date;
  domain?: string;
};

type ExpirationType = "SHORT" | "MEDIUM" | "LONG" | "SESSION" | number;

export const getCookieByKey = async (key: string) => {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(key);

  // console.log("FROM GET_COOKIE", cookie)

  if (!cookie) return null;

  return cookie.value;
};

export const setCookieByKey = async (
  key: string,
  value: string,
  expiration: ExpirationType = "SESSION",
) => {
  const cookieStore = await cookies();

  const options: Partial<CookieOptions> = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  };

  // Set expiration
  if (typeof expiration === "number") {
    // Expiration in seconds
    options.maxAge = expiration;
  } else if (expiration !== "SESSION") {
    options.maxAge = DEFAULT_EXPIRATION[expiration];
  }

  cookieStore.set(key, value, options);

  // console.log("FROM SETCOOKIE", cookieStore)
};

export const deleteCookieByKey = async (key: string) => {
  const cookieStore = await cookies();

  cookieStore.delete(key);
};
