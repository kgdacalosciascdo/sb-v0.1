import { Lightbulb } from 'lucide-react'
import learnGuideImg from '../../../assets/images/home/learn-guide.png'

export function LearnSimpleBizCard() {
  return (
    <div className="home-sky home-learn flex flex-col rounded-xl border p-4">
      <div className="mb-2.5 flex items-center gap-2">
        <Lightbulb aria-hidden="true" className="size-5 text-sky-500" />
        <h2 className="font-bold">Learn SB1</h2>
      </div>
      <img
        src={learnGuideImg}
        alt="SimpleBIZ One Basic Guide"
        className="w-full rounded-lg border border-white object-cover"
      />
      <p className="my-2.5 leading-snug text-slate-700">
        Learn the essentials of running a business and build your confidence with practical SimpleBIZ tools.
      </p>
      <a className="home-cta mt-auto self-end" href="#getting-started">Start Learning</a>
    </div>
  )
}
