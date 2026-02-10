import { Container } from "@/components/ui/container";
import { GOOGLE_WORKSPACE_LOGOS } from "@/lib/constants";

const SOLUTIONS = [
  {
    title: "For enterprise",
    description:
      "Secure collaboration tools for enterprise, with premium AI and enterprise-grade security built in for all the ways work is changing.",
    highlights: ["tools for enterprise"],
  },
  {
    title: "For small business",
    description:
      "Tools for small businesses that help teams and individuals with everyday tasks like scheduling appointments and email marketing.",
    highlights: ["small businesses", "individuals"],
  },
  {
    title: "For new business",
    description:
      "Essentials tools for new businesses and startups, including business email domains, online file sharing and storage, and more.",
    highlights: ["new businesses", "startups"],
  },
];

function highlightText(text: string, highlights: string[]) {
  let result = text;
  highlights.forEach((h) => {
    result = result.replace(
      new RegExp(`(${h})`, "gi"),
      `<span class="text-[#4285f4] font-medium">$1</span>`
    );
  });
  return result;
}

export function WorkspaceIncludes() {
  return (
    <section id="why" className="bg-white py-16 md:py-24">
      <Container>
        <h2 className="mb-8 text-center text-2xl font-semibold text-gray-800 md:text-3xl">
          Google Workspace includes:
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
                      {GOOGLE_WORKSPACE_LOGOS.slice(0, 16).map((app) => (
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

        <div className="mb-20">
          <h3 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
            Solutions for businesses,
          </h3>
          <p className="mt-2 text-center text-xl text-[#4285f4]">साना देखि ठूला सबैका लागि</p>
          <p className="mt-4 text-center text-gray-700">
            No matter the size, Google Workspace ले तपाईको business को सबै needs पूरा गर्छ
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex aspect-video items-center justify-center rounded-lg bg-gray-100">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-2xl font-bold text-[#4285f4] shadow">
                  G
                </div>
              </div>
              <h4 className="mb-3 text-xl font-bold text-gray-900">{solution.title}</h4>
              <p
                className="text-gray-600"
                dangerouslySetInnerHTML={{
                  __html: highlightText(solution.description, solution.highlights),
                }}
              />
            </article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Brands using Google Workspace to succeed online,{" "}
            <span className="text-[#4285f4]">कसरी?</span>
          </h3>
          <p className="mt-4 text-lg text-gray-700">
            कसरी teams Google Workspace सँग productivity बढाउँछन् र समय बचत गर्छन्
          </p>
        </div>
      </Container>
    </section>
  );
}
