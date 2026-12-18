import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { Container } from "../../common/Container";
import { FooterBrand } from "./FooterBrand";
import { FooterLinks } from "./FooterLink";
import { FooterServices } from "./FooterServices";
import { FooterContact } from "./FooterContact";
import { FooterBottom } from "./FooterBottom";

export const Footer = () => {
  return (
    <>
      {/* High-conversion strip placed right before the footer content */}
      {/* <ConsultationStrip /> */}

      <footer className="bg-[#1F3D35] relative overflow-hidden">
        {/* Subtle decorative background ring */}
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full border-[40px] border-white/[0.02] pointer-events-none" />

        <Container>
          <div className="relative z-10 grid gap-12 gap-y-16 py-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="md:col-span-2 lg:col-span-1">
              <FooterBrand />
            </div>

            <div className="grid grid-cols-2 gap-6 md:contents">
              <FooterLinks />

              <FooterServices />
            </div>

            <FooterContact />

            {/* Social Icons below Contact Us on Mobile only */}
            <div className="flex md:hidden gap-4 -mt-8">
              <a
                href="https://www.facebook.com/share/19yHE1CgRk/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-300 transition-all duration-300 hover:bg-[#C9A86A] hover:text-white"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="https://www.instagram.com/sreshtamultispeciality?cnvx=MW4zeXQzOGEwa3Ribg=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-300 transition-all duration-300 hover:bg-[#C9A86A] hover:text-white"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://youtube.com/@sreshtayurveda?si=fbyOL57SOqQSkfL-"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-300 transition-all duration-300 hover:bg-[#C9A86A] hover:text-white"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          <FooterBottom />
        </Container>
      </footer>
    </>
  );
};
