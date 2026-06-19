/**
 * Helpers for deriving previewable URLs from Cloudinary-hosted documents.
 *
 * Cloudinary blocks raw delivery of PDF/ZIP files by default (account Security
 * setting "Allow delivery of PDF and ZIP files"), so a PDF stored under
 * `/image/upload/.../file.pdf` cannot be shown in an `<img>`/`<iframe>` as-is.
 * Rendering a single page of the PDF as a raster image (`pg_1` + `f_jpg`) is
 * delivered as a JPG and is **not** subject to that restriction, so it works as
 * an inline preview/thumbnail regardless of the account setting.
 */

const CLOUDINARY_IMAGE_UPLOAD = /res\.cloudinary\.com\/[^/]+\/image\/upload\//;

/** Lower-cased file extension of a URL, ignoring query/hash. "" if none. */
export const getUrlExtension = (url: string): string => {
  const path = url.split("?")[0].split("#")[0];
  return path.includes(".") ? (path.split(".").pop() ?? "").toLowerCase() : "";
};

/** True when the URL points at a PDF (by extension). */
export const isPdfUrl = (url: string): boolean => getUrlExtension(url) === "pdf";

/** True when the URL is a Cloudinary image-delivery PDF we can rasterize. */
export const isCloudinaryPdf = (url: string): boolean =>
  CLOUDINARY_IMAGE_UPLOAD.test(url) && isPdfUrl(url);

/**
 * For a Cloudinary PDF URL, return a JPG preview of its first page.
 * For any other URL (non-Cloudinary, or already an image), return it unchanged.
 */
export const cloudinaryPdfPreviewUrl = (url: string): string => {
  if (!isCloudinaryPdf(url)) return url;
  const [path, query] = url.split("?");
  const preview = path
    .replace("/image/upload/", "/image/upload/pg_1,f_jpg,q_auto/")
    .replace(/\.pdf$/i, ".jpg");
  return query ? `${preview}?${query}` : preview;
};
