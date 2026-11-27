import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us - Grocery Mart",
  description: "Get in touch with Grocery Mart.",
};

export default function ContactPage() {
  return <ContactForm />;
}
