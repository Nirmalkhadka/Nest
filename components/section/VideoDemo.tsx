import { Container } from "@/components/ui/container";

export function VideoDemo() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="flex flex-col items-center">
          <div className="w-full max-w-4xl overflow-hidden rounded-xl bg-gray-200">
            <div className="flex aspect-video items-center justify-center">
              <button
                type="button"
                className="flex h-24 w-24 items-center justify-center rounded-full bg-white/90 shadow-lg transition-opacity hover:bg-white"
                aria-label="Play demo video"
              >
                <svg
                  className="ml-2 h-12 w-12 text-gray-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          </div>
          <p className="mt-6 text-center text-base text-gray-800 md:text-lg">
            <span className="font-semibold">Get A Free 15 Min Demo</span>
            <span className="text-gray-600"> · See if it fits your business</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
