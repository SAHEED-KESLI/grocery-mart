import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Breadcrumb from "@/components/Breadcrumb";
import SectionTitle from "@/components/SectionTitle";
import {
  FacebookIcon,
  GoogleIcon,
  TwitterIcon,
} from "@/components/SocialIcons";

const team = [
  { name: "Olive Yew", image: "team3.jpg" },
  { name: "Aida Joe", image: "team2.jpg" },
  { name: "Teri Dac", image: "team4.jpg" },
  { name: "Anton Bne", image: "team1.jpg" },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner>About Us</PageBanner>
      <Breadcrumb current="About Us" />

      {/* about intro */}
      <div className="py-12 lg:py-16">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="lg:pe-10">
              <h2 className="mb-4 text-[28px] font-bold leading-snug text-[#060606] dark:text-white">
                Best Offers &amp; Best Deals In Our Mart!
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#363636] dark:text-gray-300">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#363636] dark:text-gray-300">
                Sunt in culpa qui officia deserunt mollit anim id est
                laborum.Duis aute irure dolor in reprehenderit in voluptate
                velit esse cillum dolore eu fugiat nulla ariatur in
                reprehenderit.
              </p>
              <Link href="/shop" className="btn-primary mt-6">
                View Our Products
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="/images/template/about.jpg"
                alt="About Grocery Mart"
                width={640}
                height={427}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* team */}
      <section className="py-12 lg:py-16">
        <div className="container-site">
          <SectionTitle>Meet Our Team</SectionTitle>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="overflow-hidden rounded-lg bg-white shadow-[0_1px_20px_rgba(12,12,12,0.06)] dark:bg-navy-800"
              >
                <div className="group relative overflow-hidden">
                  <Image
                    src={`/images/template/${member.image}`}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="h-auto w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#080808]/30 py-5 text-center transition-transform duration-500 group-hover:translate-y-0">
                    <div className="flex items-center justify-center gap-2">
                      <a
                        href="#"
                        aria-label="Facebook"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#060606] transition-colors hover:bg-primary-500 hover:text-white"
                      >
                        <FacebookIcon className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#"
                        aria-label="Twitter"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#060606] transition-colors hover:bg-primary-500 hover:text-white"
                      >
                        <TwitterIcon className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#"
                        aria-label="Google"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#060606] transition-colors hover:bg-primary-500 hover:text-white"
                      >
                        <GoogleIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h5 className="mb-1 text-[17px]">
                    <a
                      href="#"
                      className="font-extrabold text-[#060606] transition-colors hover:text-secondary-600 dark:text-white"
                    >
                      {member.name}
                    </a>
                  </h5>
                  <small className="text-[#999] dark:text-gray-400">
                    Title Goes Here
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* team-bottom cta */}
      <div className="py-12 text-center lg:py-16">
        <div className="container-site">
          <h3 className="text-[1.5em] leading-[1.5] text-[#060606] dark:text-white md:text-[1.7em]">
            Are You Ready For Deals? Flat{" "}
            <span className="text-primary-500">30% Offer</span> on Mobiles
          </h3>
          <p className="mx-auto mt-6 max-w-[70%] text-[15px] leading-[1.8] text-[#999] dark:text-gray-400">
            Itaque earum rerum hic tenetur a sapiente delectus, ut aut
            reiciendis voluptatibus maiores alias consequatur aut perferendis
            doloribus asperiores repellat.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 text-[16px] font-semibold uppercase text-primary-500 transition-colors hover:text-[#060606] dark:hover:text-white"
          >
            Shop Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
