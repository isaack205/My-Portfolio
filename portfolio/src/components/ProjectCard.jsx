import React from "react";
import { GlareCard } from "./ui/glare-card";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({ title, description, imageUrl, liveUrl, githubUrl }) {
    return(
        <CardContainer className="inter-var">
            <CardBody className="border rounded-xl flex flex-col p-5 shadow-xl shadow-purple-700">
                <div className="flex flex-col  items-center">
                    <CardItem translateZ={60} className="text-3xl bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 font-bold">{title}</CardItem>
                    <CardItem translateZ={60} className="text-xl font-serif text-center">{description}</CardItem>
                    <CardItem translateZ="100" className="w-full mt-4">
                        <img src={imageUrl} alt="" className="h-45 w-full rounded-xl"/>
                    </CardItem>
                </div>
                <div className="flex justify-between">
                    <CardItem translateZ={20} className="px-1 py-5">
                        <a href={liveUrl} target="blank" className="flex gap-2 items-center rounded-xl px-2 py-1 bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 text-black font-bold hover:bg-gradient-to-l">
                            LiveUrl !
                        </a>
                    </CardItem>
                    <CardItem translateZ={20} as="button" className="px-1 py-5">
                        <a href={githubUrl} target="blank" className="flex gap-2 items-center rounded-xl px-2 py-1 bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 text-black font-bold hover:bg-gradient-to-l">
                            <FaGithub />
                            Github
                        </a>
                    </CardItem>
                </div>
            </CardBody>
        </CardContainer>
    )
}  