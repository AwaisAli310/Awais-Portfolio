import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Muhammad Awais",
  description: "Get in touch with Muhammad Awais for roles, internships, or freelance projects.",
};

export default function ContactPage() {
  return <Contact />;
}
