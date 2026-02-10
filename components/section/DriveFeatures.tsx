import { Container } from "@/components/ui/container";
import logo from '@/public/images/drive.jpg'
const FEATURES = [
  {
    title: "Your files, all in one place",
    description:
      "Edit and organize Google Docs, Sheets, Slides, Microsoft Office files, and PDFs in real-time. Plus, access over 100 other file types!",
    highlight: ["Google Docs", "Sheets", "Slides"],
  },
  { title: "Annotate PDFs", description: "" },
  { title: "AI-powered search", description: "" },
  { title: "Activity view", description: "" },
];

export function DriveFeatures() {
  return (
    <section
      className="py-16 md:py-24"
      style={{
        background: "linear-gradient(to right, #ffffff 0%, #f8f9fc 100%)",
      }}
    >
      <Container>
        <h2 className="mb-4 text-center text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
          Brands using Google Workspace to succeed online,{" "}
          <span className="text-[#4285f4]">कसरी?</span>
        </h2>
        <p className="mb-16 text-center text-lg text-gray-700">
          कसरी teams Google Workspace सँग productivity बढाउँछन् र समय बचत गर्छन्
        </p>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center">
            <div className="relative flex h-64 w-64 items-center justify-center md:h-80 md:w-80">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-lg md:h-40 md:w-40">
                  <div className="flex h-20 w-20 items-center justify-center bg-gradient-to-br from-[#4285f4] via-[#34a853] to-[#fbbc04] md:h-24 md:w-24">
                    <span className="text-2xl font-bold text-white md:text-3xl">                <img src={logo.src} alt="Nest Nepal Logo" className="h-8 w-8" />
</span>
                  </div>
                </div>
              </div>
              {[
                { pos: "top-0 left-1/2 -translate-x-1/2", label: "+" },
                { pos: "top-1/4 right-0 -translate-y-1/2", label: "≡" },
                { pos: "top-1/2 right-0 translate-x-4", label: "PDF" },
                { pos: "bottom-1/4 right-0 translate-y-1/2", label: "X" },
                { pos: "bottom-0 left-1/2 translate-y-1/2", label: "P" },
                { pos: "bottom-1/4 left-0 translate-y-1/2", label: "✎" },
                { pos: "top-1/2 left-0 -translate-x-4", label: "W" },
                { pos: "top-1/4 left-0 -translate-y-1/2", label: "📁" },
                { pos: "top-4 left-4", label: "🔑" },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`absolute ${item.pos} flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-200 bg-gray-100 text-sm font-medium text-gray-600`}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="flex gap-4"
              >
                <div className="h-6 w-1 flex-shrink-0 rounded-full bg-[#4285f4]" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 md:text-2xl">{f.title}</h3>
                  {f.description && (
                    <p className="mt-2 text-gray-600">
                      {f.highlight ? (
                        <>
                          Edit and organize{" "}
                          <a
                            href="#"
                            className="text-[#4285f4] hover:underline"
                          >
                            Google Docs
                          </a>
                          ,{" "}
                          <a
                            href="#"
                            className="text-[#4285f4] hover:underline"
                          >
                            Sheets
                          </a>
                          ,{" "}
                          <a
                            href="#"
                            className="text-[#4285f4] hover:underline"
                          >
                            Slides
                          </a>
                          , Microsoft Office files, and PDFs in real-time. Plus, access over 100
                          other file types!
                        </>
                      ) : (
                        f.description
                      )}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
