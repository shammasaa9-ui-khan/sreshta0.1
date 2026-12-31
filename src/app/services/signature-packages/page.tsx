import Link from "next/link";
import { Phone, Download } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/src/components/common/Container";
import { PdfViewer } from "@/src/components/pages/services/PdfViewer";

export default function SignaturePackagesPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] pt-0 pb-16 overflow-x-hidden">
      <div className="w-full md:hidden">
        <PdfViewer url="/pdf/Sreshta%20Signature%20Packages.pdf" />
      </div>

      <div className="hidden md:block w-full overflow-hidden">
        <iframe
          src="/pdf/Sreshta%20Signature%20Packages.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
          title="Sreshta Signature Packages"
          scrolling="no"
          className="w-full h-[6000px] border-0 overflow-hidden"
        />
      </div>

        <Container>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link
            href="tel:+918075870435"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1F3D35] hover:bg-[#C9A86A] text-white px-7 py-3.5 font-medium transition-colors duration-300 shadow-sm"
          >
            <Phone className="w-5 h-5" />
            <span>Call Now</span>
          </Link>

          <a
            href="/pdf/Sreshta%20Signature%20Packages.pdf"
            download="Sreshta Signature Packages.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#1F3D35] bg-white hover:bg-[#1F3D35] text-[#1F3D35] hover:text-white px-7 py-3.5 font-medium transition-colors duration-300 shadow-sm"
          >
            <Download className="w-5 h-5" />
            <span>Download PDF</span>
          </a>

          <Link
            href="https://wa.me/918075870435"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-full sm:w-12 h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white transition-colors duration-300 shadow-sm"
          >
            <FaWhatsapp className="w-6 h-6" />
            <span className="sm:hidden font-medium">WhatsApp</span>
          </Link>
          </div>
        </Container>
    </main>
  );
}
