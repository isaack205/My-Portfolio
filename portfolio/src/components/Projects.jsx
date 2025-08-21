import React from "react";
import ProjectCard from "./ProjectCard";
import { ProjectData } from "@/data/ProjectData";

export default function Projects() {

    return(
        <div className="flex flex-col items-center">
            <h1 className="text-5xl bg-clip-text text-transparent bg-gradient-to-br from-purple-500 via-violet-500 to-pink-500 font-bold">My Projects</h1>
            <div className="flex flex-col md:gap-30 lg:gap-30 md:flex-row lg:flex-row md:mt-30 lg:mt-30 mb-30">
                {ProjectData.map(project => (
                    <ProjectCard 
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        imageUrl={project.imageUrl}
                        liveUrl={project.liveUrl}
                        githubUrl={project.githubUrl}
                    />
                ))}
            </div>
        </div>
    )
}