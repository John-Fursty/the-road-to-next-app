import { getRequestConfig } from "next-intl/server";
import { getLocale } from "@/components/language/get-locale";

export default getRequestConfig(async (requestLocale) => {
  const locale = await getLocale();

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
