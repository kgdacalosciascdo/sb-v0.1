import { Lightbulb } from 'lucide-react'
import learnGuideImg from '../../../assets/images/home/learn-guide.png'

export function LearnSimpleBizCard() {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col rounded-[0.75rem] border border-[#82cbea] bg-[#c7e8f5] px-[1.3rem] pt-[0.5rem] pb-[1.3rem] max-[36rem]:px-[1rem] max-[36rem]:pb-[1rem]">
      <div className="mb-2.5 flex items-center gap-2">
        <Lightbulb aria-hidden="true" className="size-5 text-sky-500" />
        <h2 className="m-0 text-[0.92rem] font-semibold leading-none text-[#211760]">Learn SB1</h2>
      </div>
      <img
        src={learnGuideImg}
        alt="SimpleBIZ One Basic Guide"
        className="h-[9rem] w-full shrink-0 rounded-[0.55rem] border border-white bg-[#c7e8f5] object-contain max-[36rem]:h-[8rem]"
      />
      <p className="mb-0 mt-2 w-full min-w-0 text-[clamp(0.7rem,0.8vw,0.75rem)] leading-[1.35] text-slate-700">
        Learn the essentials of running a business. Managing your business doesn&apos;t have to be complicated. Build your skills and confidence with practical SimpleBIZ tools, and integrated business management tools.
      </p>
      <a className="mt-auto inline-flex items-center justify-center self-end rounded-[0.35rem] bg-[#0b86c7] px-[0.55rem] py-[0.25rem] text-[0.68rem] leading-tight text-white transition hover:bg-[#086795]" href="#getting-started">Start Learning</a>
    </div>
  )
}
