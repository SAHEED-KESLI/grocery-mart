import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "FAQ's - Grocery Mart",
  description: "Frequently asked questions about Grocery Mart.",
};

const faqs = [
  {
    q: "How do I place an order?",
    a: "Browse our shop, add your favourite groceries to the cart, then head to checkout and fill in your delivery details. It only takes a minute.",
  },
  {
    q: "What are the delivery charges?",
    a: "We deliver free on orders above ₦10,000. Below that, a flat delivery fee applies at checkout.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders placed before 4pm are usually delivered the same day within your city. Weekend deliveries may take a little longer.",
  },
  {
    q: "Can I return an item?",
    a: "Yes. If you are not happy with a product, you can return it within 7 days for a full refund or replacement.",
  },
  {
    q: "Are the products fresh?",
    a: "Absolutely. Our produce is hand-picked and sourced daily so you always receive the freshest groceries.",
  },
  {
    q: "How can I pay for my order?",
    a: "You can pay by cash on delivery, card, or bank transfer. Choose the option that suits you best at checkout.",
  },
  {
    q: "How do I track my order?",
    a: "You will receive a confirmation with your order number as soon as it is placed. Our team will keep you updated on delivery.",
  },
  {
    q: "Do you offer customer support?",
    a: "Yes, our support team is available 24/7. Reach us through the contact page and we will be happy to help.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageBanner>
        FAQ&apos;s
      </PageBanner>
      <Breadcrumb current="FAQ's" />

      <div className="py-12 lg:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-[70%]">
            {faqs.map((faq, index) => (
              <div key={faq.q} className="mb-8">
                <h3 className="mb-3 text-[1.2em] font-medium leading-[1.5] text-[#212121] dark:text-white">
                  {index + 1}. {faq.q}
                </h3>
                <p className="text-[15px] leading-[1.8] text-[#999] dark:text-gray-400">
                  <b className="font-semibold text-[#363636] dark:text-gray-300">
                    Ans.
                  </b>{" "}
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
