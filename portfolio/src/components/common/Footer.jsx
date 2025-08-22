import React from "react";
import { Button } from "../ui/button";
import { HomeIcon, ContactIcon, MapIcon, MailIcon, PhoneIcon, InfoIcon, FolderCodeIcon} from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaFacebook } from 'react-icons/fa'
import image from '@/assets/PortfolioLogo.png'
import { ThreeDMarquee } from '../ui/3d-marquee'

export default function Footer({ onScroll, refs }) {

    return(
        <footer className="backdrop-blur-3xl">
            <hr className="mt-3 border-none rounded-t-xl opacity-40 w-full p-1 bg-gradient-to-r from-pink-600 to-purple-400"/>
            <div className="flex flex-col items-center mb-5 mt-10">
                <img src={image} alt="logo" className="h-50 shadow shadow-lg hover:shadow-2xl shadow-purple-800 transition-all duration-1000 easeinout mb-5 border-black rounded-full"/>
                <p className="text-xl font-bold text-gray-400">Ready to get started?</p>
            </div>
            <div className="container mx-auto px-5 flex flex-col md:flex-row md:justify-between">
                <div className="flex flex-col w-full md:w-1/2">
                    <p className="md:text-2xl lg:text-2xl mb-3 text-pink-500 underline font-bold">Quick links</p>
                    <div className="flex flex-col ml-3 mb-8 gap-2">
                        <div className="flex flex-row gap-2 font-bold text-lg items-center">
                            <HomeIcon className="text-purple-400"/>
                            <span className="hover:text-blue-500 cursor-pointer hover:underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500" onClick={() => onScroll(refs.homeRef)}>Home</span>
                        </div>
                        <div className="flex flex-row gap-2 font-bold text-lg items-center">
                            <InfoIcon className="text-purple-400"/>
                            <span className="hover:text-blue-500 cursor-pointer hover:underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500" onClick={() => onScroll(refs.aboutRef)}>About</span>
                        </div>
                        <div className="flex flex-row gap-2 font-bold text-lg items-center">
                            <FolderCodeIcon className="text-purple-400"/>
                            <span className="hover:text-blue-500 cursor-pointer hover:underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500" onClick={() => onScroll(refs.projectsRef)}>Projects</span>
                        </div>
                        <div className="flex flex-row gap-2 font-bold text-lg items-center"> 
                            <ContactIcon className="text-purple-400"/>
                            <span className="hover:text-blue-500 cursor-pointer hover:underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500" onClick={() => onScroll(refs.contactRef)}>Contact</span>
                        </div>
                    </div>
                    <div className="mb-5">
                        <p className="underline font-bold md:text-2xl lg:text-2xl mb-3 text-pink-500">Address</p>
                        <div className="flex flex-col ml-3 gap-2">
                            <a className="flex flex-row gap-2 font-bold">
                                <MapIcon className="text-purple-400"/>
                                <span className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">Kikuyu, Kenya</span>
                            </a>
                            <a href="mailto:kahuraisaac30@gmail.com" className="flex flex-row gap-2 font-bold">
                                <MailIcon className="text-purple-400"/>
                                <span className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">kahuraisaac30@gmail.com</span>
                            </a>
                            <a href="tel:0742328330" className="flex flex-row gap-2  font-bold hover:text-blue-500">
                                <PhoneIcon className="text-purple-400"/>
                                <span className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">+254 742328330</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col w-full md:w-1/2">
                    <p className="underline font-bold md:text-2xl lg:text-2xl mb-3 text-pink-500">Follow me:</p>
                    <ul className="ml-5">
                        <a href="https://github.com/isaack205" target="blank" className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaGithub className="text-purple-400"/>
                            <li className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">Github</li>
                        </a>
                        <a href="#" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaLinkedin className="text-purple-400"/>
                            <li className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">LinkedIn</li>
                        </a>
                        <a href="#" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaInstagram className="text-purple-400"/>
                            <li className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">Instagram</li>
                        </a>
                        <a href="#" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaFacebook className="text-purple-400"/>
                            <li className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">Facebook</li>
                        </a>
                        <a href="https://wa.me/254742328330" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaWhatsapp className="text-purple-400"/>
                            <li className="hover:text-blue-500 underline bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500">Whatsapp</li>
                        </a>
                    </ul>
                </div>
            </div>
            <div className="mt-10 text-center font-bold mb-5">
                <h1 className="bg-clip-text text-transparent bg-gradient-to-l from-purple-500 via-violet-500 to-pink-500">&copy; {new Date().getFullYear()}. All rights reserved.</h1>
                <p className="bg-clip-text text-transparent bg-gradient-to-l from-purple-500 via-violet-500 to-pink-500">Made with ❤️ by Isaac Kahura</p>
            </div>
        </footer>
    )
}