import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  Github,
  MapPin,
  Calendar,
  Clock,
  Award,
  Printer,
  Sparkles,
  GraduationCap,
} from 'lucide-react'
import { resumeData } from './data/resume'
import { Reveal, BlurHeading, EDITORIAL_EASE } from './components/Reveal'
import { RichText } from './components/RichText'
import { SectionHeader } from './components/SectionHeader'

const NAV_ITEMS = [
  { id: 'education', label: '教育背景' },
  { id: 'skills', label: '专业技能' },
  { id: 'awards', label: '竞赛获奖' },
  { id: 'projects', label: '项目实践' },
  { id: 'leadership', label: '校园经历' },
  { id: 'evaluation', label: '自我评价' },
]

export default function App() {
  const [highlightTodo, setHighlightTodo] = useState(true)
  const { profile, education, skills, awards, projects, leadership, evaluation } = resumeData

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1F1D1A]">
      {/* Top Editorial Utility Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E8E1D5]/80 bg-[#FDFBF7]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3 sm:px-10">
          <nav className="hidden items-center gap-5 text-xs font-medium text-[#78716C] md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors duration-200 hover:text-[#8C5A3C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className="font-serif text-sm italic text-[#8C5A3C] md:hidden">
            Curriculum Vitae
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setHighlightTodo((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                highlightTodo
                  ? 'border-[#8C5A3C]/40 bg-[#F4ECE4] text-[#7A4424]'
                  : 'border-[#E5DDD0] bg-white text-[#78716C] hover:border-[#8C5A3C]/40'
              }`}
              title="切换高亮显示尚未填写的占位符"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{highlightTodo ? '待填项高亮：开' : '待填项高亮：关'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1D1A] px-3.5 py-1.5 text-xs font-medium text-[#FDFBF7] transition-all duration-200 hover:bg-[#8C5A3C]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>打印 / 导出 PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Sheet */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-10 sm:py-16">
        {/* Hero / Identity */}
        <section className="mb-14 border-b border-[#E5DDD0] pb-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4F6D5E]/25 bg-[#ECF2EE] px-3 py-1 text-xs font-medium text-[#3B5749]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#4F6D5E]" />
            <span>求职意向 · {profile.role}</span>
          </motion.div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <BlurHeading
                text={<RichText text={profile.name} highlightPlaceholders={highlightTodo} />}
                className="font-serif text-4xl font-semibold tracking-tight text-[#1F1D1A] sm:text-5xl"
              />
              <p className="mt-2 font-serif text-base italic text-[#78716C]">
                {profile.englishTagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-[#44403C]">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DDD0] bg-[#F7F3EC] px-2.5 py-1 font-mono">
                <Calendar className="h-3.5 w-3.5 text-[#8C5A3C]" />
                <RichText text={profile.availability} highlightPlaceholders={highlightTodo} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DDD0] bg-[#F7F3EC] px-2.5 py-1 font-mono">
                <Clock className="h-3.5 w-3.5 text-[#8C5A3C]" />
                <RichText text={profile.duration} highlightPlaceholders={highlightTodo} />
              </span>
            </div>
          </div>

          {/* Contact Row */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#44403C]">
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-2 transition-colors duration-200 hover:text-[#8C5A3C]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#8C5A3C]" />
              <span className="font-mono text-xs">
                <RichText text={profile.phone} highlightPlaceholders={highlightTodo} />
              </span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 transition-colors duration-200 hover:text-[#8C5A3C]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#8C5A3C]" />
              <span className="font-mono text-xs">
                <RichText text={profile.email} highlightPlaceholders={highlightTodo} />
              </span>
            </a>
            <div className="flex items-center gap-2">
              <Github className="h-4 w-4 shrink-0 text-[#8C5A3C]" />
              <span className="font-mono text-xs">
                <RichText text={profile.github} highlightPlaceholders={highlightTodo} />
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#8C5A3C]" />
              <span className="text-xs font-medium">{profile.location}</span>
            </div>
          </div>
        </section>

        {/* 01 Education */}
        <Reveal className="mb-14 print-break-inside-avoid">
          <section id="education">
            <SectionHeader index="01" title="教育背景" subtitle="Education" />
            <div className="rounded-xl border border-[#EAE2D6] bg-white/80 p-6 transition-all duration-300 hover:border-[#D6C7B2] hover:shadow-[0_8px_30px_rgba(31,29,26,0.04)]">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#8C5A3C]" />
                  <h3 className="font-serif text-xl font-semibold text-[#1F1D1A]">
                    {education.school}
                  </h3>
                  <span className="text-sm text-[#78716C]">·</span>
                  <span className="text-sm font-medium text-[#44403C]">
                    {education.major}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#78716C]">
                  <RichText text={education.period} highlightPlaceholders={highlightTodo} />
                </span>
              </div>

              <p className="mt-3 text-sm text-[#44403C]">
                <span className="font-medium text-[#1F1D1A]">学业表现：</span>
                <RichText text={education.gpa} highlightPlaceholders={highlightTodo} />
              </p>

              <div className="mt-4">
                <span className="mb-2 block text-xs font-medium tracking-wide text-[#78716C]">
                  核心课程
                </span>
                <div className="flex flex-wrap gap-2">
                  {education.courses.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-2.5 py-1 text-xs text-[#44403C] transition-colors duration-200 hover:border-[#8C5A3C]/50 hover:text-[#1F1D1A]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 02 Skills */}
        <Reveal className="mb-14">
          <section id="skills">
            <SectionHeader index="02" title="专业技能" subtitle="Technical Skills" />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="print-break-inside-avoid rounded-xl border border-[#EAE2D6] border-l-2 border-l-[#8C5A3C]/70 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(31,29,26,0.05)]"
                >
                  <div className="mb-2.5 flex items-baseline justify-between">
                    <h3 className="font-serif text-base font-semibold text-[#1F1D1A]">
                      {group.category}
                    </h3>
                    <span className="font-serif text-[11px] italic text-[#A8A29E]">
                      {group.english}
                    </span>
                  </div>
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {group.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E5DCCB] bg-[#F5F0E6] px-2 py-0.5 font-mono text-[11px] text-[#3F3A34] transition-transform duration-200 hover:scale-105 hover:border-[#8C5A3C]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#44403C]">
                    {group.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 03 Awards */}
        <Reveal className="mb-14 print-break-inside-avoid">
          <section id="awards">
            <SectionHeader index="03" title="竞赛与获奖经历" subtitle="Honors & Awards" />
            <div className="divide-y divide-[#EAE2D6] rounded-xl border border-[#EAE2D6] bg-white/80">
              {awards.map((award) => (
                <div
                  key={award.title}
                  className="flex flex-col justify-between gap-2 px-5 py-4 transition-colors duration-200 hover:bg-[#FAF7F2] sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A3C]" />
                    <span className="text-sm font-medium text-[#1F1D1A]">
                      {award.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pl-7 sm:pl-0">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        award.tier === 'highlight'
                          ? 'border border-[#8C5A3C]/30 bg-[#F4ECE4] text-[#7A4424]'
                          : award.tier === 'provincial'
                          ? 'border border-[#4F6D5E]/30 bg-[#ECF2EE] text-[#3B5749]'
                          : 'border border-[#E5DDD0] bg-[#F7F3EC] text-[#57534E]'
                      }`}
                    >
                      {award.level}
                    </span>
                    <span className="font-mono text-xs text-[#78716C]">
                      <RichText text={award.year} highlightPlaceholders={highlightTodo} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 04 Projects & Competition Practice */}
        <Reveal className="mb-14">
          <section id="projects">
            <SectionHeader index="04" title="项目与竞赛实践经历" subtitle="Projects & Practice" />
            <div className="space-y-6">
              {projects.map((project, idx) => (
                <article
                  key={idx}
                  className="print-break-inside-avoid rounded-xl border border-[#EAE2D6] bg-white/85 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6C7B2] hover:shadow-[0_12px_32px_rgba(31,29,26,0.05)]"
                >
                  <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                    <h3 className="font-serif text-lg font-semibold text-[#1F1D1A]">
                      <RichText text={project.title} highlightPlaceholders={highlightTodo} />
                    </h3>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-medium text-[#8C5A3C]">{project.role}</span>
                      <span className="text-[#D6C7B2]">|</span>
                      <span className="font-mono text-[#78716C]">
                        <RichText text={project.period} highlightPlaceholders={highlightTodo} />
                      </span>
                    </div>
                  </div>

                  {/* Auto-Extracted Tech & Method Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#E5DCCB] bg-[#F5F0E6] px-2 py-0.5 font-mono text-[11px] text-[#3F3A34] transition-all duration-200 hover:scale-105 hover:border-[#8C5A3C]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#44403C]">
                    {project.bullets.map((b) => (
                      <li key={b.label} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C5A3C]/70" />
                        <span>
                          <strong className="font-semibold text-[#1F1D1A]">
                            {b.label}：
                          </strong>
                          <RichText text={b.text} highlightPlaceholders={highlightTodo} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 05 Campus Leadership */}
        <Reveal className="mb-14">
          <section id="leadership">
            <SectionHeader index="05" title="校园工作与学生干部经历" subtitle="Campus Leadership" />
            <div className="space-y-5">
              {leadership.map((item) => (
                <article
                  key={item.organization}
                  className="print-break-inside-avoid rounded-xl border border-[#EAE2D6] bg-white/80 p-6 transition-all duration-300 hover:border-[#D6C7B2]"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-serif text-lg font-semibold text-[#1F1D1A]">
                      {item.organization}
                    </h3>
                    <span className="font-mono text-xs text-[#78716C]">
                      <RichText text={item.period} highlightPlaceholders={highlightTodo} />
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-2 py-0.5 text-[11px] text-[#57534E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#44403C]">
                    {item.bullets.map((b) => (
                      <li key={b.label} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F6D5E]/70" />
                        <span>
                          <strong className="font-semibold text-[#1F1D1A]">
                            {b.label}：
                          </strong>
                          <RichText text={b.text} highlightPlaceholders={highlightTodo} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 06 Self Evaluation */}
        <Reveal className="print-break-inside-avoid">
          <section id="evaluation">
            <SectionHeader index="06" title="自我评价" subtitle="Profile Summary" />
            <div className="relative rounded-xl border border-[#E5DDD0] bg-[#F7F3EC]/80 p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-2 font-serif text-5xl leading-none text-[#8C5A3C]/20"
              >
                “
              </span>
              <ul className="relative space-y-3 pl-4 text-sm leading-relaxed text-[#44403C]">
                {evaluation.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* Editorial Footer */}
        <footer className="no-print mt-16 border-t border-[#E5DDD0] pt-6 text-center text-xs text-[#78716C]">
          <p className="font-serif italic">
            Crafted with Elegant Serif Aesthetic · Resume Formatter Skill
          </p>
        </footer>
      </main>
    </div>
  )
}
