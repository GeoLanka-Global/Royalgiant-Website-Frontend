import { mockSettings } from "../../data/mockData/settings";
import { CtaBand, PageIntro, SectionTitle } from "./_shared";

export function About() {
  return (
    <>
      <PageIntro
        eyebrow="About the agency"
        title="Your education decision deserves more than a brochure."
        copy={mockSettings.about}
      />
      <section className="container-custom grid gap-12 py-16 md:grid-cols-[1fr_1fr] md:items-center">
        <div>
          <SectionTitle
            eyebrow="Who we are"
            title="Local understanding. International ambitions."
          />
          <p className="leading-7 text-text-secondary">
            We are an independent education consultancy supporting Sri Lankan
            students and families who are exploring higher education in Georgia.
            Our role is to make the options clearer and the application process
            more manageable.
          </p>
          <p className="mt-4 leading-7 text-text-secondary">
            We help students compare institutions, prepare applications, and
            understand the practical steps involved. University admissions, visa
            decisions, and professional recognition remain with the relevant
            institutions and authorities.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1100&h=800&fit=crop"
          alt="Students collaborating at a university"
          className="h-80 w-full rounded-lg object-cover"
        />
      </section>
      <section className="bg-[#f5f8fc]">
        <div className="container-custom grid gap-8 py-14 md:grid-cols-3">
          {[
            [
              "Our mission",
              "Help students make informed, confident choices about international education.",
            ],
            [
              "Our vision",
              "A transparent, student-first bridge between Sri Lankan families and Georgian institutions.",
            ],
            [
              "Our values",
              "Clear advice, respect for each student, and honest communication about what we can and cannot promise.",
            ],
          ].map(([a, b]) => (
            <div key={a} className="border-t-2 border-gold pt-5">
              <h2 className="text-xl font-bold text-navy">{a}</h2>
              <p className="mt-3 leading-7 text-text-secondary">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
