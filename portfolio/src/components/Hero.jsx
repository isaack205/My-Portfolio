import React, {useEffect, useState} from "react";
import { FlipWords } from './ui/flip-words';
import { TypewriterEffect } from "./ui/typewriter-effect.jsx";
import profPic from '../assets/Pic1.png';
import { GlareCard } from "./ui/glare-card";
import { Button } from "./ui/button";
import { FolderClosedIcon, BriefcaseBusinessIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero({ onScroll, refs }) {

    const words = ['Isaac', 'Kahura', 'Karanja'];
    const words2 = [
        {
        text: "A",
        },
        {
        text: "software",
        },
        {
        text: "developer",
        },
        {
        text: "with",
        },
        {
        text: "an",
        },
        {
        text: "eye",
        },
        {
        text: "for",
        },
        {
        text: "design",
        },
        {
        text: "and",
        },
        {
        text: "a",
        },
        {
        text: "passion",
        },
        {
        text: "for",
        },
        {
        text: "creating",
        },
        {
        text: "seamless",
        },
        {
        text: "user",
        },
        {
        text: "experiences.",
        },
        {
        text: "Bringing",
        },
        {
        text: "ideas",
        },
        {
        text: "to",
        },
        {
        text: "life",
        },
        {
        text: "with",
        },
        {
        text: "elegant",
        },
        {
        text: "and",
        },
        {
        text: "scalable",
        },
        {
        text: "web",
        },
        {
        text: "solutions.",
        },
    ];

    return(
        <div className="pt-30 flex flex-col md:flex-col lg:flex-row">
            <div className="container flex flex-col items-center justify-center lg:w-1/2 p-5 lg:p-20">
                <div className="text-3xl font-bold lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 mb-5"><span>Hello I'm</span> </div>
                <div className="mb-15">
                    <FlipWords words={words} className="font-bold text-3xl lg:text-7xl"/>
                    <hr className="mt-3 border-none rounded-xl w-full p-1 bg-gradient-to-r from-pink-600 to-purple-400"/>
                </div>
                <TypewriterEffect words={words2} className="backdrop-blur-xl rounded-xl"/>
                <div className="mt-10 flex gap-5">
                    <div className="hover:border transition-all duration-300 easeinout border-purple-400 rounded-xl p-1">
                        <Button onClick={() => onScroll(refs.projectsRef)} className="w-35 rounded-lg bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 hover:bg-gradient-to-l text-black font-bold lg:text-lg cursor-pointer"><FolderClosedIcon />My Projects</Button>
                    </div>
                    <div className="hover:border transition-all duration-300 easeinout border-purple-400 rounded-xl p-1">
                        <Button onClick={() => onScroll(refs.contactRef)} className="w-35 rounded-lg bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 hover:bg-gradient-to-l text-black font-bold lg:text-lg cursor-pointer"><BriefcaseBusinessIcon />Hire me</Button>
                    </div>
                </div>
                <div className="flex gap-4 mt-5 items-center">
                    <a href="https://github.com/isaack205" target="blank">
                        <FaGithub className="text-red-400 h-7 w-7 hover:text-purple-500"/>
                    </a>
                    <a href="#" target="blank">
                        <FaLinkedin className="text-red-400 h-7 w-7 hover:text-purple-500"/>
                    </a>
                </div>
            </div>
            <div className="container lg:w-1/2 flex items-center justify-center p-3">
                <img src={profPic} alt="My photo" className="h-80 lg:h-200 rounded-full opacity-50 shadow-lg shadow-pink-700"/>
            </div>
        </div>
    )
}