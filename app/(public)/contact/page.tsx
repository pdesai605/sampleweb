import { readData } from "@/lib/data-server";
import { ContactPageClient } from "@/components/public/ContactPageClient";
import type { ContactInfo } from "@/types";

export const metadata = {
  title: "Contact Us | Official Website",
  description: "Get in touch with our office.",
};

export default async function ContactPage() {
  const contact = await readData<ContactInfo>("contact");
  return <ContactPageClient contact={contact} />;
}
