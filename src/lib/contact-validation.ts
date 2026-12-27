import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { z } from "zod";
import { contactLimits } from "@/lib/contact";

const phoneError = "Enter a valid phone number.";

const contactMessage = z.strictObject({
  name: z.string().max(contactLimits.name).trim().min(1, "Enter your name.").regex(/^[^\r\n]+$/, "Enter your name on one line."),
  email: z.string().trim().max(contactLimits.email, "Enter an email address of 254 characters or fewer.").pipe(z.email("Enter a valid email address.")),
  phone: z.string().trim().max(contactLimits.phone, phoneError).default("").transform((value, context) => {
    if (!value) return "";
    const phone = /^\+?[0-9][0-9 .()-]+$/.test(value)
      ? parsePhoneNumberFromString(value, { defaultCountry: "IN", extract: false })
      : undefined;
    if (phone?.isValid()) return phone.number;
    context.addIssue({ code: "custom", message: phoneError });
    return z.NEVER;
  }),
  message: z.string()
    .max(contactLimits.messageMax, `Keep your message to ${contactLimits.messageMax.toLocaleString("en")} characters or fewer.`)
    .trim()
    .min(contactLimits.messageMin, `Enter a message of at least ${contactLimits.messageMin} characters.`),
  website: z.string().max(200).default(""),
});

export type ContactFieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string[]>>;

export function validateContact(input: unknown) {
  const result = contactMessage.safeParse(input);
  if (result.success) return result;
  return { success: false as const, ...z.flattenError(result.error) };
}
