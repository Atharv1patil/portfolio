'use client';

import { Avatar } from "../retroui/Avatar";


const PROFILE_IMAGE_URL =
  "https://c8.alamy.com/comp/P56AAF/education-tree-concept-book-icons-for-back-to-school-design-or-class-learning-illustration-eps10-vector-P56AAF.jpg";

const EDUCATION = [
  {
    id: "ghrce",
    institution: "G. H. Raisoni College of Engineering, Nagpur",
    degree: "Bachelor of Technology in Information and Technology",
    period: "September 2024 – Present",
    description:
      "Currently maintaining a CGPA of 9.3. Reached the Grand Finals of Smart India Hackathon 2025, competing among top teams nationwide.",
    logo: "/logo1.png",
    fallback: "GH",
    tag: "B.Tech",
  },
  {
    id: "gpp",
    institution: "Government Polytechnic, Pune",
    degree: "Diploma in Computer Engineering",
    period: "June 2024",
    description:
      "Graduated with 86.50%, building a strong foundation in computer engineering fundamentals, programming, and software development.",
    logo: "/gpp.png",
    fallback: "GP",
    tag: "Diploma",
  },
];

/* ═══════════════════════════════════════════════════════════
   Single education card
═══════════════════════════════════════════════════════════ */
function EducationCard({
  entry,
}: {
  entry: (typeof EDUCATION)[0];
}) {
  return (
    <div
      className="
        flex flex-col sm:flex-row gap-5 sm:gap-7 items-start
        border-[3px] sm:border-4 border-black
        bg-white
        shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]
        sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
        hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
        hover:translate-x-[3px] hover:translate-y-[3px]
        transition-all duration-150
        p-4 sm:p-6 lg:p-7
      "
    >
      {/* Avatar */}
      <Avatar className="w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] lg:w-[120px] lg:h-[120px] shrink-0 border-2 border-black">
        <Avatar.Image
          src={entry.logo}
          alt={entry.institution}
          className="object-contain p-2"
        />

        <Avatar.Fallback
          className="
            rounded-none
            bg-yellow-300
            font-black
            text-lg sm:text-xl
            uppercase
            tracking-wider
            text-black
          "
        >
          {entry.fallback}
        </Avatar.Fallback>
      </Avatar>

      {/* Content */}
      <div className="flex flex-col gap-2 sm:gap-2.5 flex-1 min-w-0 w-full">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3
            className="
              font-black
              text-xl sm:text-2xl lg:text-3xl
              uppercase
              tracking-tight
              leading-tight
              text-black
            "
          >
            {entry.institution}
          </h3>

          <span
            className="
              w-fit
              font-black
              text-[10px] sm:text-xs
              uppercase
              tracking-[0.2em]
              px-3 py-1.5
              bg-black text-yellow-300
              border-2 border-black
              shrink-0
            "
          >
            {entry.tag}
          </span>
        </div>

        {/* Degree */}
        <p
          className="
            font-black
            text-sm sm:text-base
            uppercase
            tracking-wide
            text-black/80
            leading-snug
          "
        >
          {entry.degree}
        </p>

        {/* Period */}
        <p
          className="
            inline-flex items-center gap-2
            font-bold
            text-[10px] sm:text-xs
            uppercase
            tracking-[0.18em]
            text-black/40
            flex-wrap
          "
        >
          <span className="inline-block w-2.5 h-2.5 bg-yellow-300 border-2 border-black shrink-0" />
          {entry.period}
        </p>

        {/* Separator */}
        <div className="h-px w-full bg-black/10 my-1" />

        {/* Description */}
        <p
          className="
            text-sm sm:text-base
            font-bold
            text-black/70
            leading-relaxed
          "
        >
          {entry.description}
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Education Section
═══════════════════════════════════════════════════════════ */
export default function EducationSection() {
  return (
    <section className="relative border-b-4 border-black py-14 sm:py-20 lg:py-28 overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-start">

          {/* LEFT */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-10">

            {/* Header */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 sm:w-10 bg-black" />

                <span
                  className="
                    font-black
                    text-[10px] sm:text-xs
                    uppercase
                    tracking-[0.25em]
                    text-black/40
                  "
                >
                  Academic Background
                </span>
              </div>

              <h2
                className="
                  text-3xl sm:text-4xl md:text-5xl lg:text-6xl
                  font-black
                  leading-none
                  uppercase
                "
              >
                <span
                  className="
                    relative inline-block
                    after:content-['']
                    after:absolute
                    after:bottom-1
                    after:left-0
                    after:w-full
                    after:h-2 sm:after:h-3
                    after:bg-yellow-300
                    after:-z-10
                  "
                >
                  EDUCATION
                </span>

                <span className="text-black/20">.</span>
              </h2>
            </div>

            {/* Image */}
            <div
              className="
                relative
                w-full
                max-w-full
                aspect-[4/5] sm:aspect-[3/4]
                border-[3px] sm:border-4 border-black
                shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
                bg-yellow-300
                overflow-hidden
              "
            >
              <img
                src={PROFILE_IMAGE_URL}
                alt="Profile"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:pt-[88px]">
            {EDUCATION.map((entry) => (
              <EducationCard key={entry.id} entry={entry} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}