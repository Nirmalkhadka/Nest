import { Container } from "@/components/ui/container";
import { PARTNER_LOGOS } from "@/lib/constants";

export function TrustedPartners() {
  return (
    <section
      className="py-16 md:py-24"
      style={{
        background: "linear-gradient(to bottom, #ffffff 0%, #f8f5ff 100%)",
      }}
    >
      <Container>
        <h2 className="mb-12 text-center text-xl font-medium text-gray-800 md:text-2xl">
          Trusted by 1,000+ Nepali businesses on their growth journey.{" "}
          <a
            href="#contact"
            className="text-[#4285f4] hover:underline"
          >
            अब तपाईको team तयार छ?
          </a>
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {PARTNER_LOGOS.map((partner) => (
            <div
              key={partner.name}
              className="flex h-16 w-24 flex-shrink-0 items-center justify-center grayscale opacity-70 transition-opacity hover:opacity-100 md:h-20 md:w-28"
              title={partner.name}
            >
              {partner.logo ? (
                <img 
                  src={partner.logo.src} 
                  alt={partner.name} 
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-500">
                  {partner.name.split(" ")[0]}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
