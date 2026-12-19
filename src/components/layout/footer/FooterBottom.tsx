"use client";

export const FooterBottom = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className=" border-t border-white/10 pt-8 pb-12">
      <div className="flex flex-col items-center justify-center gap-6 text-sm text-gray-400 md:flex-row">
        
        <p className="text-center text-xs sm:text-sm">
          © 2023 - {currentYear} Sreshta-Ayurvedic Way of Advanced Care.{" "}
          <br className="md:hidden" />
          All rights reserved. Developed By{" "}
          <a
            href="https://seabrand.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A86A] font-medium hover:underline transition-colors"
          >
            SEABRAND AI
          </a>
        </p>

      </div>
    </div>
  );
};