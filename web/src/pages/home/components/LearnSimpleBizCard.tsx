import { Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'
import learnGuideImg from '../../../assets/images/home/learn-guide.png'

export function LearnSimpleBizCard() {
  return (
    <div className="flex min-w-0 flex-col rounded-[0.75rem] border border-[#b5dcec] bg-[#d9f0f8] px-[1rem] py-[0.75rem]">
      <div className="mb-2 flex items-center gap-2">
        <Lightbulb aria-hidden="true" className="size-6 text-sky-500" />
        <h2 className="m-0 text-[16px] font-semibold leading-none text-[#211760]">Learn SB1</h2>
      </div>
      <img
        src={learnGuideImg}
        alt="SimpleBIZ One Basic Guide"
        className="aspect-[2.6] w-full shrink-0 rounded-[0.55rem] border border-white bg-[#d9f0f8] object-contain"
      />
      <div className="mt-2 flex flex-col gap-2">
        <p className="m-0 w-full min-w-0 text-[13px] font-normal leading-[1.45] text-slate-700">
          Learn the essentials of running a business. Managing your business doesn&apos;t have to be complicated. Build your skills and confidence with practical SimpleBIZ tools, and integrated business management tools.
        </p>
        <Link className="inline-flex items-center justify-center self-end rounded-[0.35rem] bg-[#0b86c7] px-[0.55rem] py-[0.25rem] text-[13px] font-medium leading-tight text-white transition hover:bg-[#086795]" to="/learning">Start Learning</Link>
      </div>
    </div>
  )
}
