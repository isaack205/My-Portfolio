import React from "react";
import { Timeline } from "./ui/timeline2";
import prompter from '../assets/Prompter.png'
import e_commerce from '../assets/UrbanSpree.png'
import { DownloadIcon } from "lucide-react";
import { Button } from "./ui/button";

export default function Experience() {

    const data = [
        {
        title: "2025",
        content: (
            <div>
                <p className="mb-8 text-xs md:text-sm text-purple-700 font-bold">
                    Deployed 2 working projects
                </p>
                <div className="mb-8">
                    <div className="flex items-center gap-2 text-xs text-pink-700 md:text-sm dark:text-neutral-300">
                    ✅ An E-commerce website
                    </div>
                    <div className="flex items-center gap-2 text-xs text-pink-700 md:text-sm dark:text-neutral-300">
                    ✅ A Retail prompter app
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <img
                    src={e_commerce}
                    alt="hero template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60"
                    />
                    <img
                    src={prompter}
                    alt="feature template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60"
                    />
                </div>
            </div>
        ),
        },
    ];

    return(
        <div className="relative w-full overflow-clip bg-">
            <Timeline data={data} />
        </div>
    )
}