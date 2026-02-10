import { Container } from "@/components/ui/container";
import { CONTACT } from "@/lib/constants";

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden rounded-t-3xl bg-gradient-to-r from-[#1a237e] to-[#3949ab] py-16 md:py-24"
      style={{
        background: "linear-gradient(to right, #1a237e 0%, #283593 50%, #3949ab 100%)",
      }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center opacity-10"
        aria-hidden
      >
        <span className="text-[10rem] font-bold tracking-tighter text-white md:text-[16rem]">
          NEST NEPAL
        </span>
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-2xl font-bold text-white">
              N
            </div>
            <span className="text-2xl font-bold tracking-wide text-white">NEST NEPAL</span>
          </div>

          <address className="not-italic text-right text-white">
            <p className="font-semibold">Nepal</p>
            <p>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "").replace(/-/g, "")}`}
                className="hover:underline"
              >
                Call us: {CONTACT.phone}
              </a>
            </p>
            <p>{CONTACT.address}</p>
            <p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="hover:underline"
              >
                {CONTACT.email}
              </a>
            </p>
          </address>
        </div>

        <nav
          className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/20 pt-8 md:flex-row"
          aria-label="Footer navigation"
        >
          <span className="text-white">Google Workspace</span>
          <ul className="flex flex-wrap items-center justify-center gap-6 text-white">
            <li>
              <a
                href="#why"
                className="hover:underline"
              >
                Why google workspace?
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="hover:underline"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Get A Quotation
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 17L17 7M17 7H7M17 7v10"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
