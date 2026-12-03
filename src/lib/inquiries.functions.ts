import { createServerFn } from "@tanstack/react-start";
import {
  contactSchema,
  inquirySchema,
  MAX_REFERENCE_IMAGE_BYTES,
  MAX_REFERENCE_IMAGES,
  REFERENCE_IMAGE_TYPES,
} from "./shop.schemas";

type SubmitResult = { ok: true } | { ok: false };

const EXTENSIONS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

function text(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
}

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => {
    if (!(input instanceof FormData)) throw new Error("Invalid form submission");
    const fields = inquirySchema.parse({
      name: text(input, "name"),
      email: text(input, "email"),
      phone: text(input, "phone"),
      event_date: text(input, "event_date"),
      desired_product: text(input, "desired_product"),
      materials: text(input, "materials"),
      design_preferences: text(input, "design_preferences"),
      budget: text(input, "budget"),
      locale: text(input, "locale"),
      website: text(input, "website"),
    });
    const files = input.getAll("images").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (files.length > MAX_REFERENCE_IMAGES) throw new Error("Too many images");
    for (const file of files) {
      if (file.size > MAX_REFERENCE_IMAGE_BYTES) throw new Error("Image too large");
      if (!REFERENCE_IMAGE_TYPES.includes(file.type)) throw new Error("Unsupported image type");
    }
    return { fields, files };
  })
  .handler(async ({ data }): Promise<SubmitResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { fields, files } = data;
    const folder = crypto.randomUUID();
    const paths: string[] = [];
    for (const [index, file] of files.entries()) {
      const path = `${folder}/${index + 1}.${EXTENSIONS[file.type] ?? "jpg"}`;
      const { error } = await supabaseAdmin.storage
        .from("inquiry-references")
        .upload(path, await file.arrayBuffer(), { contentType: file.type });
      if (error) {
        console.error("Inquiry image upload failed", error.message);
        return { ok: false };
      }
      paths.push(path);
    }
    const { error } = await supabaseAdmin.from("custom_inquiries").insert({
      name: fields.name,
      email: fields.email,
      phone: fields.phone || null,
      event_date: fields.event_date || null,
      desired_product: fields.desired_product,
      materials: fields.materials || null,
      design_preferences: fields.design_preferences || null,
      budget: fields.budget || null,
      reference_image_paths: paths,
      locale: fields.locale,
    });
    if (error) {
      console.error("Inquiry insert failed", error.message);
      return { ok: false };
    }
    return { ok: true };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      subject: data.subject || null,
      message: data.message,
      locale: data.locale,
    });
    if (error) {
      console.error("Contact insert failed", error.message);
      return { ok: false };
    }
    return { ok: true };
  });
