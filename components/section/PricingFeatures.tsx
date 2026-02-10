import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WHATSAPP_LINK, GOOGLE_WORKSPACE_LOGOS } from "@/lib/constants";

const FEATURES: Record<
  string,
  Array<{ icon: string; text: string; bold?: string }>
> = {
  Storage: [{ icon: "drive", text: "30GB Pooled Storage per user", bold: "30GB Pooled" }],
  Communicate: [
    { icon: "gmail", text: "Secured & Personalized Gmail" },
    { icon: "calendar", text: "Always in Track with Schedule" },
    { icon: "meet", text: "HD Video Calls (100 Users)", bold: "100 Users" },
    { icon: "chat", text: "Gossip Secretly in your Group" },
  ],
  Collaborate: [
    { icon: "docs", text: "Documents with Google Docs" },
    { icon: "sheets", text: "Data Insights with Google Sheets" },
    { icon: "slides", text: "Present with Google Slides" },
    { icon: "tasks", text: "Surveys, To-dos and Many More" },
  ],
  Control: [
    { icon: "shield", text: "Basic Security & Admin Control", bold: "Basic Security & Admin Control" },
    { icon: "admin", text: "Standard Endpoint Management", bold: "Standard Endpoint Management" },
    { icon: "search", text: "Smart Search with Workspace" },
    { icon: "vault", text: "Vault for eDiscovery" },
    { icon: "backup", text: "Backup options for Drive and Gmail" },
  ],
};

const PLATFORM_FEATURES = [
  {
    title: "Premium AI built-in",
    description:
      "Do your best work faster with the Gemini app, NotebookLM, and Gemini in Gmail, Docs, Sheets, and more.",
  },
  {
    title: "Tools born in the Cloud",
    description:
      "Collaborate in real time, from any device, across tools that are always up-to-date.",
  },
  {
    title: "Enterprise-grade security",
    description:
      "Protect your emails, files, and meetings with AI-powered security and compliance controls.",
  },
];

function FeatureIcon({ icon }: { icon: string }) {
  const base = "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded";
  const colors: Record<string, string> = {
    drive: "bg-gradient-to-br from-[#4285f4] via-[#34a853] to-[#fbbc04]",
    gmail: "bg-[#ea4335]",
    calendar: "bg-[#4285f4]",
    meet: "bg-[#00897b]",
    chat: "bg-[#34a853]",
    docs: "bg-[#4285f4]",
    sheets: "bg-[#34a853]",
    slides: "bg-[#fbbc04]",
    tasks: "bg-[#ff9800]",
    shield: "bg-[#4285f4]",
    admin: "bg-[#4285f4]",
    search: "bg-[#4285f4]",
    vault: "bg-[#4285f4]",
    backup: "bg-[#4285f4]",
  };

  // Find the corresponding app in GOOGLE_WORKSPACE_LOGOS
  const app = GOOGLE_WORKSPACE_LOGOS.find(app => 
    app.name.toLowerCase() === icon.toLowerCase()
  );

  return (
    <div className={`${base} ${colors[icon] || "bg-gray-400"} text-white`}>
      {app?.logo ? (
        <img src={app.logo.src} alt={app.name} className="h-6 w-6 object-contain" />
      ) : (
        <span className="text-xs font-bold">{icon[0].toUpperCase()}</span>
      )}
    </div>
  );
}

export function PricingFeatures() {
  return (
    <section id="pricing" className="bg-white py-16 md:py-24">
      <Container>
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            के <span className="text-[#4285f4]">Google Workspace</span> तपाईको business growth को
            लागि <span className="text-[#4285f4]">best fit हो?</span>
          </h2>
          <p className="mt-6 text-lg text-gray-700">
            Tailored Plans तपाईको Online Presence को हरेक पहलुलाई Elevate र Empower गर्न
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Gmail", "Drive", "Calendar", "Docs", "Meet", "Sheets", "Chat"].map((name) => {
              const app = GOOGLE_WORKSPACE_LOGOS.find(app => app.name === name);
              return (
                <div
                  key={name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-md"
                  aria-hidden
                >
                  {app?.logo ? (
                    <img src={app.logo.src} alt={name} className="h-8 w-8 object-contain" />
                  ) : (
                    <div className={`h-8 w-8 rounded ${app?.bg || "bg-gray-200"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <article className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-lg text-gray-700">Rs.</span>
              <span className="text-4xl font-bold text-gray-900">499</span>
              <span className="text-lg text-gray-400 line-through">560</span>
            </div>
            <p className="mt-2 flex items-center gap-1 text-sm text-gray-600">
              per user / month, 1 year commitment
              <button
                type="button"
                className="rounded-full bg-[#e8f0fe] p-0.5"
                title="More info"
                aria-label="More info"
              >
                <svg className="h-4 w-4 text-[#4285f4]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
              </button>
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#ffccdd] px-6 py-3 font-medium text-gray-800 transition-colors hover:bg-[#ffb8ce]"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contact Sales
            </a>
          </article>

          <div className="space-y-8">
            {Object.entries(FEATURES).map(([category, items]) => (
              <div key={category}>
                <h4 className="mb-4 text-lg font-bold text-gray-900">{category}</h4>
                <ul className="space-y-3">
                  {items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3"
                    >
                      <FeatureIcon icon={item.icon} />
                      <span className="text-gray-700">
                        {item.bold ? (
                          <>
                            {item.text.split(item.bold)[0]}
                            <strong>{item.bold}</strong>
                            {item.text.split(item.bold)[1]}
                          </>
                        ) : (
                          item.text
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
            सबै Tools एउटै Platform मा{" "}
            <span className="text-[#4285f4]">Google Workspace</span>
          </h3>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PLATFORM_FEATURES.map((f) => (
              <div
                key={f.title}
                className="text-center"
              >
                <h4 className="text-xl font-bold text-gray-900">{f.title}</h4>
                <p className="mt-2 text-gray-600">{f.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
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
      </Container>
    </section>
  );
}
