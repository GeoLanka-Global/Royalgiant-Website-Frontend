import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import { courseService } from "../../services/mockService";
import type { Course } from "../../types";
import { CtaBand, PageIntro, SectionTitle } from "./_shared";

export function Fees() {
  const [items, setItems] = useState<Course[]>([]);
  const [query, setQuery] = useState("");
  useEffect(() => {
    void courseService.getPublished().then(setItems);
  }, []);
  const fees = items
    .flatMap((c) => c.universityFees.map((f) => ({ ...f, courseName: c.name })))
    .filter((f) =>
      `${f.courseName} ${f.universityName}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  return (
    <>
      <PageIntro
        eyebrow="Cost planning"
        title="Build a realistic picture of the investment."
        copy="Tuition is only part of the budget. Compare program durations and ask for current, university-confirmed fee schedules before making a decision."
      />
      <section className="container-custom py-12">
        <SectionTitle
          eyebrow="Indicative comparison"
          title="Program and university options"
          copy="Some fees are not published in the available data. We do not estimate or invent figures; request a current quote for your shortlist."
        />
        <label className="relative mb-5 block max-w-md">
          <Search
            size={17}
            className="absolute left-3 top-3 text-text-secondary"
          />
          <input
            className="form-input pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by course or university"
          />
        </label>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-[#f5f8fc] text-xs uppercase text-text-secondary">
              <tr>
                <th className="p-4">Program</th>
                <th className="p-4">University</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Annual tuition</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {fees.map((f) => (
                <tr key={f.id} className="border-t border-border text-sm">
                  <td className="p-4 font-medium text-navy">{f.courseName}</td>
                  <td className="p-4 text-text-secondary">
                    {f.universityName}
                  </td>
                  <td className="p-4 text-text-secondary">{f.duration}</td>
                  <td className="p-4 text-text-secondary">
                    {f.annualTuitionFee
                      ? `${f.currency} ${f.annualTuitionFee.toLocaleString()}`
                      : "Confirm current fee"}
                  </td>
                  <td className="p-4">
                    <Link to="/contact" className="font-semibold text-navy">
                      Ask us <ChevronRight className="inline" size={15} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-5 text-text-secondary">
          Fees are indicative only and may change. Accommodation, living costs,
          insurance, travel, and currency changes are additional. Confirm
          figures directly with the university.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
