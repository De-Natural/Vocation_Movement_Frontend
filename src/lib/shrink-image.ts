/**
 * Shrink a photo in the browser before uploading it.
 *
 * Phone photos are often 3–8 MB, but the backend on Vercel rejects request
 * bodies over ~4.5 MB, and a profile picture never needs more than ~1000px.
 * Images already small enough are returned untouched; anything that can't be
 * decoded (or a browser without canvas support) also falls back to the original.
 */
const MAX_DIMENSION = 1200;
const TARGET_BYTES = 1024 * 1024; // leave files under 1 MB alone

export async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || typeof createImageBitmap !== "function") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= TARGET_BYTES) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    return file;
  }
}
