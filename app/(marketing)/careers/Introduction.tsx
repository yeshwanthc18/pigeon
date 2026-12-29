import { Reveal } from '@/components/site/animated'
import { ArrowRight } from 'lucide-react'

const Introduction = () => {
  return (
        <section className="px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="container-pigeon">
          <div className="grid gap-8 border-b border-[#101914]/15 pb-10 md:grid-cols-[1.1fr_0.9fr] md:items-end md:pb-14">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538] sm:text-xs">
                  Work with us
                </span>
              </div>

              <h2 className="max-w-2xl text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                Bring your skills.
                <span className="block text-[#8A1538]">
                  Build what comes next.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-xl text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                People are central to every successful project. At Pigeon
                Engineering, we value practical expertise, professional
                commitment, teamwork, and a willingness to keep learning.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#101914]/50 sm:text-xs">
              Opportunities at Pigeon
            </span>

            <a
              href="#open-positions"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8A1538]"
            >
              View open positions
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>
  )
}

export default Introduction