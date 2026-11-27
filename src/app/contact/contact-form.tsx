"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/SocialIcons";

const socials = [
  { name: "Twitter", Icon: TwitterIcon },
  { name: "Facebook", Icon: FacebookIcon },
  { name: "LinkedIn", Icon: LinkedinIcon },
  { name: "GitHub", Icon: GithubIcon },
  { name: "Instagram", Icon: InstagramIcon },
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
    <div>
      <section className="py-12 lg:py-16" id="contact">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* info */}
            <div className="lg:pe-10">
              <h2 className="mb-4 text-[28px] font-bold leading-[38px] text-[#060606] dark:text-white">
                Contact Info
              </h2>
              <p className="mb-10 text-[18px] leading-[30px] text-[#363636] dark:text-gray-300">
                We enjoy discussing new projects and design challenges. Please
                share as much info, as possible so we can get the most out of
                our first catch-up.
              </p>

              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-[15px] text-[#363636] dark:text-gray-300">
                  <MapPin className="h-5 w-5 shrink-0 text-secondary-600 dark:text-secondary-300" />
                  10001, 5th Avenue, 12202 street, USA.
                </li>
                <li className="flex items-center gap-4 text-[15px]">
                  <Phone className="h-5 w-5 shrink-0 text-secondary-600 dark:text-secondary-300" />
                  <a
                    href="tel:+1211127368"
                    className="text-[#363636] transition-colors hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-400"
                  >
                    +1(21) 112 7368
                  </a>
                </li>
                <li className="flex items-center gap-4 text-[15px]">
                  <Mail className="h-5 w-5 shrink-0 text-secondary-600 dark:text-secondary-300" />
                  <a
                    href="mailto:example@mail.com"
                    className="text-[#363636] transition-colors hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-400"
                  >
                    example@mail.com
                  </a>
                </li>
              </ul>

              <h4 className="mb-3 mt-10 text-[16px] font-semibold capitalize text-[#060606] dark:text-white">
                Follow Us
              </h4>
              <ul className="flex items-center">
                {socials.map(({ name, Icon }) => (
                  <li key={name}>
                    <a
                      href="#"
                      aria-label={name}
                      className="mr-3.5 text-[24px] text-secondary-600 transition-colors hover:text-primary-500 dark:text-secondary-300"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name*"
                  required
                  className="form-field"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email*"
                  required
                  className="form-field"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject*"
                  required
                  className="form-field"
                />
                <input
                  type="text"
                  name="website"
                  placeholder="Website URL*"
                  required
                  className="form-field"
                />
              </div>
              <textarea
                name="message"
                placeholder="Type your message here*"
                required
                rows={6}
                className="form-field resize-none"
              />
              <button type="submit" className="btn-primary">
                Send Message
              </button>
              {sent && (
                <p
                  role="status"
                  className="font-semibold text-green-600 dark:text-green-400"
                >
                  Message sent!
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* map */}
      <div className="w-full">
        <iframe
          title="Grocery Mart location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d317718.69319292053!2d-0.3817765050863085!3d51.528307984912544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C+UK!5e0!3m2!1sen!2spl!4v1562654563739!5m2!1sen!2spl"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
