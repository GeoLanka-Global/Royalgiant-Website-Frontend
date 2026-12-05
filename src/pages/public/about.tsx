import { CtaBand, PageIntro, SectionTitle } from "./_shared";

const leaders = [
  {
    name: "Mr. H E K Malitha Jayawardena",
    role: "Chairman & Founder",
    image: "/images/ceo.jpg",
    bio: "Holding a BSc (Honours) in Accounting & Finance, Mr. Jayawardena founded Royal Giant Group to take Sri Lankan products and services to local and global markets, and to help Sri Lanka grow as a leading economy.",
  },
  {
    name: "Mr. K A Amara Arachchige",
    role: "Deputy Chairperson",
    image: "/images/deputy.jpg",
    bio: "A graduate of the University of Sri Jayewardenepura, Mr. Amara Arachchige is actively involved in the group's strategy, financial management and operations.",
  },
  {
    name: "Mr. Yasendra Jayasekara",
    role: "Director, International Relations",
    image: "/images/director.jpg",
    bio: "Mr. Jayasekara spent 10 years as Assistant General Manager (Head of Marketing) at Hasara International. A marketer and strategic networker, he is a member of an international honour society in economics, with a professional network that spans leading local and global brands.",
  },
];

const principles = [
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
];

export function About() {
  return (
    <>
      <PageIntro
        eyebrow="About Royal Giant"
        title="Sri Lankan roots. A global outlook."
        copy="Royal Giant International is here to help students and families move from first questions to confident decisions about studying in Georgia."
      />

      <section className="container-custom grid gap-12 py-16 md:grid-cols-2 md:items-center">
        <div>
          <SectionTitle
            eyebrow="Our story"
            title="Built on a bigger ambition for Sri Lanka."
          />
          <p className="leading-7 text-text-secondary">
            Royal Giant Group began with its founder's vision: to take Sri
            Lankan products and services to the world, and in doing so support
            the country's journey as a developing economy.
          </p>
          <p className="mt-4 leading-7 text-text-secondary">
            Royal Giant International carries that global outlook into
            education. We help students compare institutions, prepare
            applications and understand the practical steps of studying in
            Georgia.
          </p>
          <p className="mt-4 leading-7 text-text-secondary">
            University admissions, visa decisions and professional recognition
            remain with the relevant institutions and authorities.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1100&h=800&fit=crop"
          alt="Students collaborating at a university"
          className="h-80 w-full rounded-lg object-cover"
        />
      </section>

      <section className="bg-[#f5f8fc]">
        <div className="container-custom py-16">
          <SectionTitle
            eyebrow="Leadership"
            title="The people behind Royal Giant."
          />
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {leaders.map((leader) => (
              <article
                key={leader.name}
                className="overflow-hidden rounded-lg bg-white shadow-sm"
              >
                <img
                  src={leader.image}
                  alt={`${leader.name}, ${leader.role}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="border-t-2 border-gold p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                    {leader.role}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-navy">
                    {leader.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-custom grid gap-8 py-14 md:grid-cols-3">
        {principles.map(([title, text]) => (
          <div key={title} className="border-t-2 border-gold pt-5">
            <h2 className="text-xl font-bold text-navy">{title}</h2>
            <p className="mt-3 leading-7 text-text-secondary">{text}</p>
          </div>
        ))}
      </section>

      <CtaBand />
    </>
  );
}