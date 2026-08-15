// import type { Metadata } from "next";
// import { Download, GraduationCap, Briefcase } from "lucide-react";
// import { PageHero } from "@/components/PageHero";
// import { Reveal } from "@/components/Reveal";
// import { profile, experience, education, skillGroups } from "@/lib/data";

// export const metadata: Metadata = {
//   title: "Resume — Muhammad Awais",
//   description: "Download the resume of Muhammad Awais, Software Engineer & Full-Stack / Mobile Developer.",
// };

// export default function ResumePage() {
//   return (
//     <>
//       <PageHero eyebrow="Resume" title="My résumé, at a glance.">
//         <Reveal delay={0.2}>
//           <a
//             href={profile.resumeUrl}
//             download
//             className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-ink to-accent text-white pl-6 pr-5 py-3.5 text-sm font-medium hover:opacity-90 transition-opacity"
//           >
//             <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
//             Download Resume (PDF)
//           </a>
//         </Reveal>
//       </PageHero>

//       <section className="max-w-4xl mx-auto px-6 md:px-8 pb-20 md:pb-28">
//         <Reveal>
//           <p className="text-text-muted leading-relaxed mb-14 max-w-2xl">{profile.summary}</p>
//         </Reveal>

//         <Reveal delay={0.05}>
//           <div className="flex items-center gap-2 mb-6">
//             <Briefcase size={16} className="text-accent" />
//             <h2 className="font-display text-2xl font-semibold text-ink">Experience</h2>
//           </div>
//         </Reveal>
//         <div className="space-y-8 mb-16">
//           {experience.map((job, i) => (
//             <Reveal key={job.org} delay={0.05 + i * 0.04}>
//               <div className="rounded-2xl border border-border-soft bg-white p-6 card-shadow">
//                 <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
//                   <h3 className="font-display text-lg font-semibold text-ink">
//                     {job.role} <span className="text-text-muted font-normal">· {job.org}</span>
//                   </h3>
//                   <span className="mono-label text-[10px] text-text-dim">{job.period}</span>
//                 </div>
//                 <ul className="space-y-1.5">
//                   {job.points.map((p) => (
//                     <li key={p} className="flex gap-2.5 text-sm text-text-muted leading-relaxed">
//                       <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
//                       {p}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </Reveal>
//           ))}
//         </div>

//         <Reveal>
//           <div className="flex items-center gap-2 mb-6">
//             <GraduationCap size={16} className="text-accent" />
//             <h2 className="font-display text-2xl font-semibold text-ink">Education</h2>
//           </div>
//         </Reveal>
//         <Reveal delay={0.05} className="mb-16">
//           <div className="rounded-2xl border border-border-soft bg-white p-6 card-shadow">
//             <p className="text-ink font-medium">{education.degree}</p>
//             <p className="text-text-muted text-sm">
//               {education.school} · {education.period}
//             </p>
//             <p className="text-text-dim text-sm mt-1">{education.detail}</p>
//             <p className="text-text-dim text-sm mt-1">{education.prior}</p>
//           </div>
//         </Reveal>

//         <Reveal>
//           <h2 className="font-display text-2xl font-semibold text-ink mb-6">Skills</h2>
//         </Reveal>
//         <Reveal delay={0.05} className="grid sm:grid-cols-2 gap-4">
//           {skillGroups.map((group) => (
//             <div key={group.label} className="rounded-2xl border border-border-soft bg-white p-5 card-shadow">
//               <p className="mono-label text-[10px] text-text-dim mb-2.5">{group.label}</p>
//               <p className="text-sm text-text-muted leading-relaxed">{group.items.join(", ")}</p>
//             </div>
//           ))}
//         </Reveal>
//       </section>
//     </>
//   );
// }


import type { Metadata } from "next";
import {
  ArrowDownToLine,
  Briefcase,
  CalendarDays,
  Code2,
  Database,
  GraduationCap,
  Megaphone,
  Monitor,
  Smartphone,
  Cloud,
  Settings,
  Sparkles,
  UserRound,
  FileText,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { profile, experience, education, skillGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume — Muhammad Awais",
  description:
    "Download the resume of Muhammad Awais, Software Engineer & Full-Stack / Mobile Developer.",
};

const skillIcons = {
  Languages: Code2,
  Frontend: Monitor,
  Mobile: Smartphone,
  Backend: Database,
  Databases: Database,
  "Auth & Cloud": Cloud,
  "Tooling & Practice": Settings,
  "AI-Assisted Development": Sparkles,
};

const experienceIcons = {
  briefcase: Briefcase,
  monitor: Monitor,
  megaphone: Megaphone,
};

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4fd2a0]/10 text-[#19845f]">
        <Icon size={17} strokeWidth={2.2} />
      </div>

      <h2 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.025em] text-[#14251f]">
        {title}
      </h2>

      <div className="hidden sm:flex items-center gap-1.5">
        <span className="h-px w-10 bg-[#4fd2a0]/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#4fd2a0]" />
      </div>
    </div>
  );
}

function ResumeIllustration() {
  return (
    <div
      className="
        pointer-events-none
        relative
        flex
        h-[215px]
        w-[235px]
        items-center
        justify-center
        xs:h-[260px]
        xs:w-[300px]
        sm:h-[310px]
        sm:w-[360px]
      "
      aria-hidden="true"
    >
      {/* Main glow */}
      <div className="absolute h-[220px] w-[220px] rounded-full bg-[#4fd2a0]/[0.08] blur-2xl" />

      <div className="absolute h-[190px] w-[190px] rounded-full border border-[#4fd2a0]/10 bg-[#4fd2a0]/[0.025]" />

      <div className="absolute h-[155px] w-[155px] rounded-full border border-[#4fd2a0]/10" />

      {/* Orbit */}
      <div className="absolute h-[115px] w-[285px] rounded-[50%] border border-[#4fd2a0]/20 rotate-[-8deg]" />

      <div className="absolute right-[8%] top-[38%] h-3 w-3 rounded-full border-2 border-white bg-[#4fd2a0] shadow-[0_0_0_5px_rgba(79,210,160,0.12)]" />

      {/* Document */}
      <div
        className="
          relative
          z-10
          h-[190px]
          w-[137px]
          rotate-[11deg]
          rounded-[18px]
          border
          border-[#1e7558]/20
          bg-white
          shadow-[10px_20px_35px_rgba(24,91,68,0.13)]
        "
      >
        {/* Paper top */}
        <div className="absolute inset-x-0 top-0 h-5 rounded-t-[18px] bg-gradient-to-b from-[#f9fffc] to-transparent" />

        {/* Profile circle */}
        <div className="absolute left-1/2 top-[24px] flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#4fd2a0]/15">
          <UserRound size={20} className="text-[#3ba97e]" />
        </div>

        {/* Text lines */}
        <div className="absolute left-[24px] right-[24px] top-[82px] space-y-3">
          <div className="h-2.5 w-[65%] rounded-full bg-[#4fd2a0]/65" />
          <div className="h-2 w-full rounded-full bg-[#4fd2a0]/25" />
          <div className="h-2 w-[88%] rounded-full bg-[#4fd2a0]/25" />
          <div className="h-2 w-[74%] rounded-full bg-[#4fd2a0]/25" />
        </div>

        <div className="absolute bottom-[24px] left-[24px] right-[24px] space-y-2.5">
          <div className="h-2 w-[58%] rounded-full bg-[#4fd2a0]/45" />
          <div className="h-2 w-[82%] rounded-full bg-[#4fd2a0]/20" />
          <div className="h-2 w-[68%] rounded-full bg-[#4fd2a0]/20" />
        </div>
      </div>

      {/* Decorative dots */}
      <span className="absolute left-[13%] top-[25%] h-1.5 w-1.5 rounded-full bg-[#4fd2a0]/60" />
      <span className="absolute right-[12%] top-[20%] h-1.5 w-1.5 rounded-full bg-[#4fd2a0]/40" />
      <span className="absolute left-[24%] bottom-[17%] h-1 w-1 rounded-full bg-[#4fd2a0]/60" />
      <span className="absolute right-[20%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-[#4fd2a0]/50" />

      <span className="absolute left-[17%] top-[39%] text-[#4fd2a0]/35">
        ✦
      </span>

      <span className="absolute right-[8%] bottom-[34%] text-[#4fd2a0]/40">
        ✦
      </span>
    </div>
  );
}

function EducationIllustration() {
  return (
    <div
      className="
        pointer-events-none
        absolute
        bottom-0
        right-5
        hidden
        h-[125px]
        w-[220px]
        opacity-50
        sm:block
      "
      aria-hidden="true"
    >
      <div className="absolute bottom-3 left-8 h-4 w-[145px] rounded-full bg-[#4fd2a0]/10 blur-sm" />

      {/* Books */}
      <div className="absolute bottom-5 right-7 h-7 w-[125px] rotate-[-3deg] rounded-md border border-[#4fd2a0]/20 bg-[#4fd2a0]/[0.08]" />
      <div className="absolute bottom-9 right-12 h-7 w-[115px] rotate-[3deg] rounded-md border border-[#4fd2a0]/20 bg-white" />
      <div className="absolute bottom-14 right-9 h-7 w-[120px] rotate-[-2deg] rounded-md border border-[#4fd2a0]/20 bg-[#4fd2a0]/[0.06]" />

      {/* Graduation cap */}
      <div className="absolute bottom-[63px] right-[65px]">
        <div className="relative h-7 w-14 rotate-[-5deg] bg-[#4fd2a0]/20 [clip-path:polygon(50%_0%,100%_45%,50%_90%,0%_45%)]" />
        <div className="absolute left-1/2 top-3 h-8 w-9 -translate-x-1/2 rounded-b-lg border-b border-l border-r border-[#4fd2a0]/20 bg-[#4fd2a0]/10" />
      </div>

      {/* Plant */}
      <div className="absolute bottom-5 left-7">
        <div className="mx-auto h-8 w-10 rounded-b-xl bg-[#4fd2a0]/15" />
        <div className="absolute bottom-7 left-4 h-8 w-2 -rotate-[28deg] rounded-full bg-[#4fd2a0]/20" />
        <div className="absolute bottom-9 left-0 h-5 w-8 -rotate-[25deg] rounded-full bg-[#4fd2a0]/20" />
        <div className="absolute bottom-9 left-5 h-6 w-8 rotate-[25deg] rounded-full bg-[#4fd2a0]/20" />
      </div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <main className="relative overflow-hidden bg-[#fbfdfc]">
      {/* Soft background atmosphere */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[-180px]
          h-[500px]
          w-[900px]
          -translate-x-1/2
          rounded-full
          bg-[#4fd2a0]/[0.035]
          blur-3xl
        "
      />

      <div className="relative mx-auto max-w-[1120px] px-5 pb-20 pt-8 sm:px-8 md:pb-28 md:pt-12 lg:px-10">
        {/* ============================================================ */}
        {/* HERO                                                         */}
        {/* ============================================================ */}

        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-2">
          <Reveal>
            <div className="max-w-[650px]">
              {/* Eyebrow */}
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#19845f]" />

                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#20362f]">
                  RESUME
                </span>
              </div>

              {/* Heading */}
              <h1
                className="
                  font-display
                  text-[36px]
                  font-semibold
                  leading-[1.02]
                  tracking-[-0.045em]
                  text-[#17251f]
                  xs:text-[42px]
                  xs:leading-[0.98]
                  xs:tracking-[-0.055em]
                  sm:text-[60px]
                  md:text-[70px]
                  lg:text-[72px]
                "
              >
                My résumé,
                <br />
                <span className="relative inline-block text-[#177d5b]">
                  at a glance.
                  <span
                    className="
                      absolute
                      -bottom-2
                      left-0
                      h-[4px]
                      w-[82%]
                      rounded-full
                      bg-[#4fd2a0]
                    "
                  />
                </span>
              </h1>

              {/* Download */}
              <Reveal delay={0.12}>
                <a
                  href={profile.resumeUrl}
                  download
                  className="
                    group
                    mt-8
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    bg-[#177d5b]
                    px-5
                    py-3
                    text-[11px]
                    font-semibold
                    text-white
                    shadow-[0_8px_22px_rgba(23,125,91,0.16)]
                    transition-all
                    hover:-translate-y-0.5
                    hover:bg-[#126d4f]
                  "
                >
                  <ArrowDownToLine
                    size={14}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                  Download Résumé (PDF)
                </a>
              </Reveal>
            </div>
          </Reveal>

          {/* Illustration */}
          <Reveal delay={0.12}>
            <div className="flex justify-center lg:justify-end">
              <ResumeIllustration />
            </div>
          </Reveal>
        </section>

        {/* ============================================================ */}
        {/* SUMMARY                                                       */}
        {/* ============================================================ */}

        <Reveal delay={0.1}>
          <section className="mt-3 max-w-[760px] lg:-mt-5">
            <p className="text-[12px] leading-[1.75] text-[#4d625a] sm:text-[13px]">
              {profile.summary}
            </p>
          </section>
        </Reveal>

        {/* ============================================================ */}
        {/* EXPERIENCE                                                    */}
        {/* ============================================================ */}

        <section className="mt-12 sm:mt-14">
          <Reveal>
            <SectionHeading icon={Briefcase} title="Experience" />
          </Reveal>

          <div className="space-y-3">
            {experience.map((job, index) => {
              const Icon =
                experienceIcons[
                  job.icon as keyof typeof experienceIcons
                ] ?? Briefcase;

              return (
                <Reveal key={`${job.org}-${job.role}`} delay={index * 0.04}>
                  <article
                    className="
                      group
                      relative
                      overflow-hidden
                      rounded-[15px]
                      border
                      border-[#dcebe5]
                      border-l-[3px]
                      border-l-[#26986f]
                      bg-white
                      px-4
                      py-4
                      shadow-[0_6px_22px_rgba(24,65,52,0.07)]
                      transition-all
                      hover:-translate-y-0.5
                      hover:shadow-[0_10px_28px_rgba(24,65,52,0.10)]
                      sm:px-5
                      sm:py-4.5
                    "
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      {/* Icon */}
                      <div
                        className="
                          flex
                          h-12
                          w-12
                          shrink-0
                          items-center
                          justify-center
                          rounded-[13px]
                          bg-[#4fd2a0]/10
                          text-[#19845f]
                        "
                      >
                        <Icon size={21} strokeWidth={2} />
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <h3 className="font-display text-[14px] font-semibold text-[#17251f] sm:text-[15px]">
                            {job.role}
                            <span className="font-normal text-[#177d5b]">
                              {" "}
                              - {job.org}
                            </span>
                          </h3>

                          <div className="flex shrink-0 items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.08em] text-[#278260]">
                            <CalendarDays size={11} />
                            {job.period}
                          </div>
                        </div>

                        <ul className="mt-2.5 space-y-1">
                          {job.points.map((point) => (
                            <li
                              key={point}
                              className="
                                flex
                                gap-2
                                text-[10px]
                                leading-[1.55]
                                text-[#52655e]
                                sm:text-[10.5px]
                              "
                            >
                              <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#26986f]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/* EDUCATION                                                     */}
        {/* ============================================================ */}

        <section className="mt-12 sm:mt-14">
          <Reveal>
            <SectionHeading icon={GraduationCap} title="Education" />
          </Reveal>

          <Reveal delay={0.05}>
            <article
              className="
                relative
                min-h-[125px]
                overflow-hidden
                rounded-[15px]
                border
                border-[#dcebe5]
                bg-white
                px-5
                py-5
                shadow-[0_6px_22px_rgba(24,65,52,0.07)]
                sm:px-6
              "
            >
              <div className="relative z-10 flex items-start gap-4">
                {/* Degree icon */}
                <div
                  className="
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-[#4fd2a0]/10
                    text-[#19845f]
                  "
                >
                  <GraduationCap size={28} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-semibold text-[#17251f] sm:text-[15px]">
                    {education.degree}
                  </h3>

                  <p className="mt-1 text-[10.5px] text-[#50645c]">
                    {education.school}
                    <span className="mx-2 text-[#26986f]">•</span>
                    {education.period}
                  </p>

                  <div className="mt-2 inline-flex rounded-full bg-[#4fd2a0]/10 px-2.5 py-1 text-[9px] font-semibold text-[#177d5b]">
                    {education.detail}
                  </div>

                  <p className="mt-2 text-[10px] text-[#65766f]">
                    {education.prior}
                  </p>
                </div>
              </div>

              <EducationIllustration />
            </article>
          </Reveal>
        </section>

        {/* ============================================================ */}
        {/* SKILLS                                                        */}
        {/* ============================================================ */}

        <section className="mt-12 sm:mt-14">
          <Reveal>
            <SectionHeading icon={Code2} title="Skills" />
          </Reveal>

          <Reveal
            delay={0.05}
            className="grid gap-2.5 sm:grid-cols-2"
          >
            {skillGroups.map((group) => {
              const Icon =
                skillIcons[
                  group.label as keyof typeof skillIcons
                ] ?? Code2;

              return (
                <div
                  key={group.label}
                  className="
                    group
                    flex
                    min-h-[68px]
                    items-center
                    gap-3
                    rounded-[13px]
                    border
                    border-[#e0ece7]
                    bg-white
                    px-3.5
                    py-3
                    shadow-[0_4px_16px_rgba(24,65,52,0.055)]
                    transition-all
                    hover:-translate-y-0.5
                    hover:border-[#4fd2a0]/30
                    hover:shadow-[0_8px_22px_rgba(24,65,52,0.08)]
                  "
                >
                  {/* Skill icon */}
                  <div
                    className="
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-[#4fd2a0]/10
                      text-[#19845f]
                      transition-transform
                      group-hover:scale-105
                    "
                  >
                    <Icon size={19} strokeWidth={2} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="
                        font-mono
                        text-[8px]
                        font-semibold
                        uppercase
                        tracking-[0.12em]
                        text-[#238263]
                      "
                    >
                      {group.label}
                    </p>

                    <p className="mt-1 text-[9.5px] leading-[1.45] text-[#586a63] sm:text-[10px]">
                      {group.items.join(", ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </section>
      </div>
    </main>
  );
}