import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GOOGLE_WORKSPACE_LOGOS } from "@/lib/constants";

export function Hero() {
  return (
    <section className="min-h-screen  rgba(20, 109, 225, 0) px-4 py-8 md:py-12">
      <Container>
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl px-6 py-12 md:px-12 md:py-16",
            "bg-rgba(20, 109, 225, 0)"
          )}
        >
          <div className="flex flex-col items-center text-center">
            <h1 className="text-3xl font-bold text-[#4285f4] md:text-4xl">Google Workspace</h1>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {GOOGLE_WORKSPACE_LOGOS.slice(0, 5).map((app) => (
                <div
                  key={app.name}
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-white shadow-md"
                  aria-hidden
                >
                  {app.logo ? (
                    <img src={app.logo.src} alt={app.name} className="h-8 w-8 object-contain" />
                  ) : (
                    <div className={`h-8 w-8 rounded ${app.bg}`} />
                  )}
                </div>
              ))}
            </div>

            <h2 className="mt-8 max-w-3xl text-2xl font-bold leading-tight text-gray-900 md:text-3xl lg:text-4xl">
              किन कही Businesses efficiently चल्छन्, र केही daily operations मै struggle गर्छन्?
            </h2>
            <p className="mt-4 max-w-2xl text-base text-gray-800 md:text-lg">
              Reason luck, ads वा team size होइन. Reason हो right partner with right tools.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <div className="relative inline-block rounded-lg bg-[#ff6b9d] px-6 py-4 shadow-md">
                <span className="block text-xs font-medium text-white">DISCOUNT UP TO</span>
                <span className="text-3xl font-bold text-white md:text-4xl">20%</span>
              </div>
              <div className="relative inline-block rounded-lg bg-[#ff6b9d] px-6 py-4 shadow-md">
                <span className="block text-xs font-medium text-white">After Discount</span>
                <span className="text-3xl font-bold text-white md:text-4xl">Rs. 499</span>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-base text-gray-800">
              Everything Your Business Needs to Work Smarter. A complete Google Workspace setup done
              right by Nest Nepal.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                variant="pink"
                size="lg"
                className="flex items-center gap-2"
              >
                <span className="flex h-2.5 w-2.5 rounded-full bg-red-500" />
                15 min · Free Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex items-center gap-2"
              >
                Get a quotation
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
              </Button>
            </div>
          </div>
        </div>

        {/* <div className="mt-8 flex aspect-video items-center justify-center rounded-xl bg-gray-300">
          <button
            type="button"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-white/80 shadow-lg transition-opacity hover:bg-white"
            aria-label="Play video"
          >
            <svg
              className="ml-1 h-10 w-10 text-gray-700"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div> */}
      </Container>
    </section>
  );
}
