import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Vortex } from '../ui/vortex';

export default function Layout( {children, onScroll, refs} ) {

    return(
        <div className="">
            <Header onScroll={onScroll} refs={refs}/>
                <Vortex className="min-h-screen">
                    {children}
                </Vortex>
            <Footer onScroll={onScroll} refs={refs}/>
        </div>
    )
}