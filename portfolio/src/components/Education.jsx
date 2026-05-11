import React from "react";
import { Timeline } from "./ui/timeline";
import PLP from '../assets/PLP.png'
import PLP2 from '../assets/plp2.png'
import Chuka from '../assets/Chuka.png'
import Chuka2 from '../assets/Chuka2.png'
import { Button } from "./ui/button";
import { DownloadIcon, ViewIcon } from "lucide-react";
import { toast } from "sonner";

export default function Education() {

    const handleClick = () => {
        toast.info('Not yet available !')
    }

    const data = [
        {
        title: "Feb 2025- July 2025",
        content: (
            <div>
                <p className="mb-8 text-xs md:text-sm text-purple-700 font-bold">
                    Software development at PowerLearnProject Academy
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <img
                        src={PLP}
                        alt="startup template"
                        width={500}
                        height={500}
                        className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60"
                    />
                    <img
                        src={PLP2}
                        alt="startup template"
                        width={500}
                        height={500}
                        className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60"
                    />
                </div>
            </div>
        ),
        },
        {
        title: "Sept 2024 - 'Till date'",
        content: (
            <div>
                <p className="mb-8 text-xs md:text-sm text-purple-700 font-bold">
                    Bachelor's degree in Computer Science at Chuka University
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <img
                    src={Chuka}
                    alt="hero template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60"
                    />
                    <img
                    src={Chuka2}
                    alt="feature template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60"
                    />
                </div>
                <div className="mt-8">
                    <Button onClick={handleClick} className="flex items-center gap-2 text-xs text-white md:text-sm dark:text-neutral-300 justify-center rounded-xl p-1 hover:-translate-y-3 shadow-lg hover:shadow-purple-900 transition-all duration-500 easeinout bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 text-black font-bold">
                        <ViewIcon />
                        View my cv?
                    </Button>
                </div>
            </div>
        ),
        },
    ];

    return(
        <div className="relative w-full overflow-clip mb-30">
            <Timeline data={data} />
        </div>
    )
}