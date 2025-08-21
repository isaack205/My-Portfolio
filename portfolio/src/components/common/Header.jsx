import React from "react";
import { Button } from "../ui/button";
import profileImage from '@/assets/PortfolioLogo.png';
import { MoonIcon, SunIcon } from "lucide-react";

export default function Header({ onScroll, refs}) {

    return(
        <header className="fixed z-50 shadow-md shadow-purple-500 rounded-b-lg w-full flex items-center justify-between px-2 py-2 backdrop-blur-xl">
            <img src={profileImage} alt="Logo" className="h-7 rounded-full cursor-pointer hover:shadow-lg hover:shadow-purple-600 lg:h-15" onClick={() => onScroll(refs.homeRef)}/>
            <nav className="flex-grow flex justify-center">
                <ul>
                    <Button className={`bg-no bg-clip-text text-transparent bg-gradient-to-l from-purple-500 via-violet-500 to-pink-500 cursor-pointer text-sm md:text-2xl lg:text-2xl shadow-none font-bold hover:bg-gradient-to-r hover:underline hover:shadow-lg duration-300 transition-all easeinout hover:shadow-purple-600`}>
                        <li onClick={() => onScroll(refs.homeRef)}>Home</li>
                    </Button>
                    <Button className={`bg-no bg-clip-text text-transparent bg-gradient-to-l from-purple-500 via-violet-500 to-pink-500 cursor-pointer text-sm md:text-2xl lg:text-2xl shadow-none font-bold hover:bg-gradient-to-r hover:underline hover:shadow-lg duration-300 transition-all easeinout hover:shadow-purple-600`}>
                        <li onClick={() => onScroll(refs.aboutRef)}>About</li>
                    </Button>
                    <Button className={`bg-no bg-clip-text text-transparent bg-gradient-to-l from-purple-500 via-violet-500 to-pink-500 cursor-pointer text-sm md:text-2xl lg:text-2xl shadow-none font-bold hover:bg-gradient-to-r hover:underline hover:shadow-lg duration-300 transition-all easeinout hover:shadow-purple-600`}>
                        <li onClick={() => onScroll(refs.projectsRef)}>Projects</li>
                    </Button>
                    <Button className={`bg-no bg-clip-text text-transparent bg-gradient-to-l from-purple-500 via-violet-500 to-pink-500 cursor-pointer text-sm md:text-2xl lg:text-2xl shadow-none font-bold hover:bg-gradient-to-r hover:underline hover:shadow-lg duration-300 transition-all easeinout hover:shadow-purple-600`}>
                        <li onClick={() => onScroll(refs.contactRef)}>Contact</li>
                    </Button>
                </ul>
            </nav>
            {/* <div className={`cursor-pointer rounded-full shadow-xl p-1`}>
                <SunIcon className="h-8 w-8 text-purple-600"/>
            </div> */}
        </header>
    )
}