import React from "react";

export default function AboutMe() {

    return(
        <div className="mt-20 md:mt-40 lg:mt-40 mb-20 md:mb-50 lg:mb-50 flex flex-col items-center">
            <h1 className="text-5xl bg-clip-text text-transparent bg-gradient-to-br from-purple-500 via-violet-500 to-pink-500 font-bold">About Me</h1>
            <div className="container px-7">
                <div className="container flex flex-col md:flex-row lg:flex-row justify-center gap-10 mt-10 md:mt-50 lg:mt-50">
                    <div className="flex items-center font-bold italic shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 easeinout shadow-pink-700 rounded-xl text-pink-200 text-shadow-lg text-shadow-black p-5 bg-gradient-to-t from-purple-500 via-violet-500 to-pink-500 opacity-80">
                        <p className="lg:text-4xl">Hi, I'm Isaac — a tech-driven problem solver with a passion for building scalable solutions that make a real-world impact. I thrive in fast-paced environments where innovation meets execution. My approach blends curiosity, precision, and a deep respect for collaboration.</p>
                    </div>
                    <div className="flex items-center justify-center font-bold italic shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 easeinout shadow-pink-700 rounded-xl text-pink-200 text-shadow-lg text-shadow-black p-5 bg-gradient-to-t from-purple-500 via-violet-500 to-pink-500 opacity-80">
                        <p className="lg:text-4xl font-serif">Whether it's leading a team through a complex deployment or diving into the nitty-gritty of a new framework, I bring energy, adaptability, and a growth mindset to every challenge. I'm not just looking for a job — I'm looking to contribute meaningfully to a mission.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}