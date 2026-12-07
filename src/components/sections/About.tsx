"use client";

import { useState } from "react";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      className="min-h-screen scroll-mt-20 bg-[#F5F1E8] px-6 py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto grid max-w-[1500px] items-start gap-14 lg:grid-cols-2 lg:gap-16">

        {/* Article */}
        <article className="max-w-[680px]">

          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#C87543]">
            A little about me
          </p>

          <h2 className="mb-9 font-[var(--font-manrope)] text-4xl font-bold leading-tight tracking-tight text-[#183D32] md:text-5xl">
            More than a profession.
            <span className="mt-2 block text-[#C87543]">
              A work in progress.
            </span>
          </h2>

          <div className="space-y-6 text-base leading-8 text-[#555B54] md:text-lg">

            <p>
              I am Samuel Makau Kieha, a Mathematics and Computer Science
              student with a growing interest in the intersection of
              technology, business, leadership and community development.
              My interests are driven by curiosity, a desire to understand
              how things work, and the belief that meaningful ideas should
              eventually translate into meaningful action.
            </p>

            <p>
              I am interested in how ideas become practical solutions,
              how businesses create value, and how people can work together
              to build something meaningful. My experiences span software
              development, customer service and sales, alongside community
              initiatives and collaborative projects.
            </p>

            {expanded && (
              <div className="space-y-6">
                <p>
                  I enjoy exploring different fields because I believe
                  valuable perspectives often emerge where disciplines
                  meet. Technology can improve how we work, business can
                  create opportunities, and leadership can bring people
                  together around a shared purpose.
                </p>

                <p>
                  Beyond professional development, I value relationships,
                  personal discipline, continuous learning and contributing
                  to the communities around me. I am interested not only in
                  what can be built, but also in who benefits from it and
                  the lasting value it creates.
                </p>

                <p>
                  My journey is still unfolding. I am learning, experimenting,
                  building and taking on new responsibilities. I see my
                  professional identity as something that can grow and evolve
                  with experience, opportunities and the problems I choose
                  to solve.
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#C87543] pb-2 text-sm font-bold text-[#183D32] transition-colors hover:text-[#C87543]"
          >
            {expanded ? "See Less" : "See More"}
            <span>{expanded ? "↑" : "→"}</span>
          </button>

        </article>

        {/* My Outlook */}
        <div className="outlook-panel">

          <div className="outlook-heading">
            <p className="outlook-label">My Outlook</p>

            <h3 className="outlook-title">
              Ideas are only the beginning.
            </h3>

            <p className="outlook-intro">
              Three principles that shape how I approach life, work and impact.
            </p>
          </div>

          <div className="outlook-principles">

            <div className="outlook-item">
              <h4>Create</h4>
              <p>
                Turning ideas into projects, solutions and experiences
                that serve a purpose.
              </p>
            </div>

            <div className="outlook-item">
              <h4>Innovate</h4>
              <p>
                Exploring better ways to solve problems, build systems
                and create opportunities.
              </p>
            </div>

            <div className="outlook-item">
              <h4>Nurture</h4>
              <p>
                Investing in people, relationships and communities
                because meaningful progress is shared.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
