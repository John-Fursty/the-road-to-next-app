import { put, del } from "@vercel/blob";

export async function uploadLogo(file: File, name: string): Promise<string> {
  const ext = file.name.split(".").pop() || "svg";
  const fileName = `logos/${Date.now()}-${name.replace(/[^a-zA-Z0-9]/g, "_")}.${ext}`;

  const { url } = await put(fileName, file, {
    access: "public",
    contentType: file.type,
  });

  return url;
}

export async function deleteLogo(logoUrl: string): Promise<void> {
  if (!logoUrl) return;

  try {
    const url = new URL(logoUrl);
    const pathname = url.pathname;

    if (!logoUrl.includes(".blob.vercel.app")) return;

    await del(pathname);
  } catch (error) {
    console.error("Failed to delete logo:", error);
  }
}
