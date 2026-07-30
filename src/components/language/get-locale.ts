import { cookies } from "next/headers";

export const getLocale = async () => {
  const store = await cookies();

  const locale = store.get("locale")?.value || "en";

  return locale;
};
