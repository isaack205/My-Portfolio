import SkillCard from "./SkillCard";
import { skillsData } from "@/data/SkillsData";

export default function Skills() {

    return(
        <div className="mb-30">
            <h1 className="text-center text-5xl bg-clip-text text-transparent bg-gradient-to-br from-purple-500 via-violet-500 to-pink-500 font-bold mb-10">Skills</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {skillsData.map(skill => (
                    <SkillCard
                        key={skill.name}
                        name={skill.name}
                        icon={skill.icon}
                    />
                ))}
            </div>
        </div>
    )
}