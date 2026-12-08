import { getTranslations } from "next-intl/server";
import { ExternalButton } from "@/components/ui/ExternalButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/config/site";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const metadata = pageMeta(
  "Join and contact",
  "How to join AMSU and how to reach us.",
  "/join",
);

// SAMPLE TEXT: confirm these answers before publishing.
const faq = [
  ["Who can join?", "Any Muslim student at AASTU, in any year or department."],
  ["Is there a fee?", "To be confirmed by the committee."],
  [
    "I am new to practising. Can I still come?",
    "Yes. Many circles start from the basics, and questions are welcome.",
  ],
  [
    "How much time do I need to give?",
    "As much as you can. Attending one program is a good start, and volunteering is optional.",
  ],
  ["Can sisters join?", "Yes. There is a sisters' affairs sector to contact."],
];

export default async function Join({ params }: Params) {
  await initLocale(params);
  const t = await getTranslations("common");
  const pending = t("linkSoon");
  return (
    <>
      <PageHeader
        title="Join and contact"
        lead="Whether you arrived this week or are in your final year, you are welcome."
      />
      <div className="wrap section grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2>How to join</h2>
          <ol className="mt-8 space-y-6">
            {[
              "Fill in the join form, or message us on Telegram.",
              "A senior student contacts you and answers your questions.",
              "Choose a circle, tutorial group or volunteer sector.",
            ].map((step, i) => (
              <li key={step} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="khatam grid size-12 shrink-0 place-items-center bg-green-700 font-display text-xl font-bold text-white"
                >
                  {i + 1}
                </span>
                <span className="text-xl">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <ExternalButton
              primary
              href={site.links.joinForm}
              label={t("join")}
              pending={pending}
            />
          </div>

          <h2 className="mt-16 mb-6">Common questions</h2>
          <div className="border-t-2 border-green-700">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-green-100">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="text-2xl text-green-700 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="h-fit bg-ivory p-7 md:p-10">
          <h2 className="text-3xl">Contact</h2>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-muted">Meeting place</dt>
              <dd className="text-xl font-bold">{site.meetingPlace || t("toBeAnnounced")}</dd>
            </div>
            <div>
              <dt className="text-muted">Email</dt>
              <dd className="text-xl font-bold break-words">
                {site.email ? (
                  <a className="text-link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                ) : (
                  t("toBeAnnounced")
                )}
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col items-start gap-3">
            <ExternalButton href={site.links.telegram} label="Telegram" pending={pending} />
            <ExternalButton href={site.links.instagram} label="Instagram" pending={pending} />
            <ExternalButton href={site.links.youtube} label="YouTube" pending={pending} />
          </div>
        </aside>
      </div>
    </>
  );
}
