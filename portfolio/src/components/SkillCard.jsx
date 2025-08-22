import React from "react";

export default function SkillCard({ name, icon: Icon}) {

    return(
        <div className="flex flex-col p-3 justify-between items-center">
            <div className="flex flex-col justify-between w-50 h-50 lg:w-60 lg:h-60 rounded-xl opacity-90 items-center backdrop-blur-3xl hover:-translate-y-3 transition-all duration-300 easeinout border border-2 border-purple-500 shadow-lg hover:shadow-purple-500">
                <Icon className="h-30 w-25 p-1 rounded text-black mt-5 bg-gradient-to-br from-pink-500 via-violet-500 to-pink-500"/>
                <p className="font-bold text-2xl mb-4 bg-clip-text text-transparent bg-gradient-to-br from-pink-500 via-violet-500 to-pink-500">{name}</p>
            </div>
        </div>
    )
}