import { Check } from "lucide-react";
import { CtaBand, PageIntro, SectionTitle } from "./_shared";

export function StudyInGeorgia() {
  const points = [
    [
      "European academic setting",
      "Explore degree programs delivered in an international environment, with many English-medium options.",
    ],
    [
      "Student life in Tbilisi",
      "A compact, energetic capital with public transport, historic streets, and a growing international student community.",
    ],
    [
      "Plan the whole budget",
      "Compare tuition alongside housing, food, transport, insurance, and travel before committing.",
    ],
    [
      "Verify before you enroll",
      "Admissions, visa rules, and professional recognition can change. Check directly with official institutions.",
    ],
  ];
  return (
    <>
      <PageIntro
        eyebrow="Study destination"
        title="Study in Georgia, with your eyes open and a plan in hand."
        copy="A practical introduction to universities, student life, costs, and the application journey for Sri Lankan students."
      />
      <section className="container-custom py-16">
        <SectionTitle
          eyebrow="The opportunity"
          title="A different kind of European student experience."
          copy="Georgia offers a distinct mix of academic options and everyday life. The right fit depends on your field, goals, budget, and the requirements of your future career."
        />
        <div className="grid gap-7 md:grid-cols-2">
          {points.map(([title, copy], i) => (
            <article
              key={title}
              className="grid grid-cols-[48px_1fr] gap-4 border-t border-border py-5"
            >
              <span className="text-2xl font-bold text-[#927033]">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#f5f8fc]">
        <div className="container-custom grid gap-8 py-16 md:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Before you decide"
              title="Questions worth asking early"
            />
            <ul className="space-y-4 text-sm leading-6 text-text-secondary">
              {[
                "Does the program meet the entry requirements for your intended career?",
                "What are the full annual costs, including living expenses?",
                "Which documents need translation, attestation, or verification?",
                "What are the current visa and residence requirements?",
              ].map((q) => (
                <li key={q} className="flex gap-3">
                  <Check size={17} className="mt-1 shrink-0 text-[#927033]" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-white p-7">
            <h3 className="text-xl font-bold text-navy">
              A simple application roadmap
            </h3>
            <ol className="mt-5 space-y-4">
              {[
                "Explore programs and shortlist universities",
                "Confirm eligibility and current requirements",
                "Prepare and submit your documents",
                "Follow the institution's admission process",
                "Plan visa, travel, and arrival arrangements",
              ].map((s, i) => (
                <li key={s} className="flex gap-3 text-sm text-text-secondary">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
