import React from "react";
import { Button } from "../ui/button";
import { HomeIcon, ContactIcon, MapIcon, MailIcon, PhoneIcon, InfoIcon, FolderCodeIcon} from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaFacebook } from 'react-icons/fa'
import image from '@/assets/PortfolioLogo.png'
import { ThreeDMarquee } from '../ui/3d-marquee'

export default function Footer({ onScroll, refs }) {

    return(
        <footer className="border border-b border-r border-l p-2 rounded-t-xl">
            <div className="flex flex-col items-center mb-5">
                <img src={image} alt="logo" className="h-50 shadow shadow-lg hover:shadow-xl shadow-yellow-800 mb-5 border-black rounded-full"/>
                <p className="text-xl font-bold">Ready to get started?</p>
            </div>
            <div className="container mx-auto flex flex-col md:flex-row md:justify-between">
                <div className="flex flex-col w-full md:w-1/2">
                    <p className="underline font-bold md:text-2xl lg:text-2xl mb-3">Quick links</p>
                    <div className="flex flex-col ml-3 mb-8 gap-2">
                        <div className="flex flex-row gap-2 font-bold hover:text-blue-500 hover:underline text-lg items-center">
                            <HomeIcon />
                            <span className="" onClick={() => onScroll(refs.homeRef)}>Home</span>
                        </div>
                        <div className="flex flex-row gap-2 font-bold hover:text-blue-500 hover:underline text-lg items-center">
                            <InfoIcon />
                            <span className="" onClick={() => onScroll(refs.aboutRef)}>About</span>
                        </div>
                        <div className="flex flex-row gap-2 font-bold hover:text-blue-500 hover:underline text-lg items-center">
                            <FolderCodeIcon />
                            <span className="" onClick={() => onScroll(refs.projectsRef)}>Projects</span>
                        </div>
                        <div className="flex flex-row gap-2 font-bold hover:text-blue-500 hover:underline text-lg items-center"> 
                            <ContactIcon />
                            <span className="" onClick={() => onScroll(refs.contactRef)}>Contact</span>
                        </div>
                    </div>
                    <div className="mb-5">
                        <p className="underline font-bold md:text-2xl lg:text-2xl mb-3">Address</p>
                        <div className="flex flex-col ml-3 gap-2">
                            <a className="flex flex-row gap-2 font-bold hover:text-blue-500">
                                <MapIcon />
                                <span>Kikuyu, Kenya</span>
                            </a>
                            <a href="mailto:kahuraisaac30@gmail.com" className="flex flex-row gap-2 font-bold hover:text-blue-500">
                                <MailIcon />
                                <span>kahuraisaac30@gmail.com</span>
                            </a>
                            <a href="tel:0742328330" className="flex flex-row gap-2  font-bold hover:text-blue-500">
                                <PhoneIcon />
                                <span>+254 742328330</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col w-full md:w-1/2">
                    <p className="underline font-bold md:text-2xl lg:text-2xl mb-3">Follow me:</p>
                    <ul className="ml-5">
                        <a href="https://github.com/isaack205" target="blank" className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaGithub />
                            <li>Github</li>
                        </a>
                        <a href="#" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaLinkedin />
                            <li>LinkedIn</li>
                        </a>
                        <a href="#" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaInstagram/>
                            <li>Instagram</li>
                        </a>
                        <a href="#" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaFacebook />
                            <li>Facebook</li>
                        </a>
                        <a href="https://wa.me/254742328330" target="blank"  className="flex gap-1 items-center font-bold hover:text-blue-500 hover:underline text-lg">
                            <FaWhatsapp />
                            <li>Whatsapp</li>
                        </a>
                    </ul>
                </div>
            </div>
            <div className="mt-10 text-center font-bold mb-5">
                <p>&copy; {new Date().getFullYear()}. All rights reserved.</p>
                <p>Made with ❤️ by Isaac Kahura</p>
            </div>
        </footer>
    )
}