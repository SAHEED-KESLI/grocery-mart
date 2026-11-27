import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us - Grocery Mart",
  description: "Get in touch with Grocery Mart.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner>Contact Us</PageBanner>
      <Breadcrumb current="Contact Us" />
      <ContactForm />
    </>
  );
}
