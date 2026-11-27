"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const info = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["10001, 5th Avenue,", "London, UK"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+44-000-888-999", "+44-000-888-998"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["info@grocerymart.com", "support@grocerymart.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon - Sat: 8am - 9pm", "Sunday: Closed"],
  },
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl dark:text-white">
          Contact Us
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          We would love to hear from you
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* contact info */}
        <div className="space-y-4">
          {info.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-navy-800"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-50 text-secondary-600 dark:bg-navy-700 dark:text-secondary-300">
                <item.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                {item.lines.map((line) => (
                  <p key={line} className="text-sm text-gray-500 dark:text-gray-400">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* map placeholder */}
          <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-secondary-200 bg-secondary-50 text-secondary-600 dark:border-white/20 dark:bg-navy-800 dark:text-secondary-300">
            <div className="text-center">
              <MapPin className="mx-auto h-8 w-8" />
              <p className="mt-2 font-semibold">Find us on the map</p>
            </div>
          </div>
        </div>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-navy-800"
        >
          <div className="grid gap-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-900 dark:text-gray-100"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-900 dark:text-gray-100"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="How can we help?"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-secondary-600 dark:border-white/15 dark:bg-navy-900 dark:text-gray-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-primary-500 py-3 font-semibold text-white transition hover:bg-primary-600"
            >
              Send Message
            </button>
            {sent && (
              <p role="status" className="text-center font-semibold text-green-600">
                Message sent!
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
