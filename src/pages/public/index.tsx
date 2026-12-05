import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  blogService,
  courseService,
  universityService,
} from "../../services/mockService";
import { mockTestimonials } from "../../data/mockData/testimonials";
import type { Blog, Course, University } from "../../types";
import {
  BlogCards,
  button,
  CourseCards,
  CtaBand,
  heroImage,
  SectionTitle,
  UniversityCards,
} from "./_shared";

export function Home() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  useEffect(() => {
    void Promise.all([
      universityService.getFeatured(),
      courseService.getPublished(),
      blogService.getPublished(),
    ]).then(([u, c, b]) => {
      setUniversities(u.slice(0, 3));
      setCourses(c.slice(0, 3));
      setBlogs(b.slice(0, 3));
    });
  }, []);
  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden bg-navy text-white">
        <img
          src={heroImage}
          alt="Historic Tbilisi overlooking the city"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f33]/95 via-[#0b1f33]/80 to-[#0b1f33]/25" />
        <div className="container-custom relative grid min-h-[620px] items-center py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <Sparkles size={14} /> Sri Lankan students · Georgia, Europe
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.08] md:text-7xl">
              Make your next chapter{" "}
              <span className="text-gold">international.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              A thoughtful, supported path to university in Georgia. Compare
              your options, understand the process, and make a decision that
              fits your future.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className={button}>
                Plan my application <ArrowRight size={17} />
              </Link>
              <Link
                to="/universities"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore universities
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-gold" /> Personal university
                guidance
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-gold" /> From application to
                arrival
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-border bg-white">
        <div className="container-custom grid gap-5 py-8 sm:grid-cols-3">
          <div>
            <strong className="text-2xl text-navy">01</strong>
            <p className="mt-1 text-sm text-text-secondary">
              Find a program that fits
            </p>
          </div>
          <div>
            <strong className="text-2xl text-navy">02</strong>
            <p className="mt-1 text-sm text-text-secondary">
              Prepare a complete application
            </p>
          </div>
          <div>
            <strong className="text-2xl text-navy">03</strong>
            <p className="mt-1 text-sm text-text-secondary">
              Arrive ready to begin
            </p>
          </div>
        </div>
      </section>
      <section className="container-custom py-16 md:py-20">
        <SectionTitle
          eyebrow="Why Georgia"
          title="An international education, within reach."
          copy="Georgia brings together English-medium programs, a welcoming student environment, and a European setting. We help you look beyond the headline and assess each option carefully."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              "Recognized pathways",
              "Compare programs and verify recognition for your intended career with the relevant authorities.",
              ShieldCheck,
            ],
            [
              "A city with character",
              "Study in Tbilisi, a lively capital where historic neighborhoods meet a modern student community.",
              MapPin,
            ],
            [
              "Support that stays close",
              "Get practical help with university selection, documents, applications, and pre-departure planning.",
              GraduationCap,
            ],
          ].map(([title, copy, Icon]) => (
            <div key={String(title)} className="border-t-2 border-gold py-5">
              <Icon size={24} className="text-navy" />
              <h3 className="mt-4 font-bold text-navy">{String(title)}</h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                {String(copy)}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#f5f8fc]">
        <div className="container-custom py-16">
          <SectionTitle
            eyebrow="University shortlist"
            title="Start with the right campus."
          />
          <UniversityCards items={universities} />
          <Link
            to="/universities"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy"
          >
            View all universities <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="container-custom py-16">
        <SectionTitle
          eyebrow="Explore programs"
          title="Build a future around what interests you."
        />
        <CourseCards items={courses} />
        <Link
          to="/courses"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy"
        >
          Explore all courses <ArrowRight size={16} />
        </Link>
      </section>
      <section className="bg-navy py-14 text-white">
        <div className="container-custom">
          <SectionTitle
            eyebrow="How we help"
            title="Clear steps. Steady guidance."
            copy="You stay in control of every decision. We make the process easier to understand and help you prepare each step with confidence."
          />
          <div className="grid gap-7 md:grid-cols-4">
            {[
              [
                "01",
                "Discover",
                "Understand your goals, budget, and preferred field.",
              ],
              [
                "02",
                "Compare",
                "Review universities, entry criteria, and fees.",
              ],
              ["03", "Apply", "Prepare documents and submit your application."],
              ["04", "Prepare", "Plan your visa steps, travel, and arrival."],
            ].map(([n, title, text]) => (
              <div key={n} className="border-t border-white/25 pt-4">
                <span className="text-sm font-bold text-gold">{n}</span>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-custom py-16">
        <SectionTitle
          eyebrow="Student voices"
          title="A little less overwhelming, a lot more possible."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {mockTestimonials.slice(0, 3).map((t) => (
            <blockquote key={t.id} className="border-l-2 border-gold pl-5">
              <p className="leading-7 text-text-main">"{t.review}"</p>
              <footer className="mt-4 text-sm">
                <strong className="text-navy">{t.studentName}</strong>
                <span className="block text-text-secondary">
                  {t.course} · {t.university}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
      <section className="bg-[#f5f8fc]">
        <div className="container-custom py-16">
          <SectionTitle
            eyebrow="Field notes"
            title="Useful reading for your next decision."
          />
          <BlogCards items={blogs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
