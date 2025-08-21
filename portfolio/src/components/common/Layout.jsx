import React from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout( {children, onScroll, refs} ) {

    return(
        <div className="">
            <Header onScroll={onScroll} refs={refs}/>
                <div>
                    {children}
                </div>
            <Footer onScroll={onScroll} refs={refs}/>
        </div>
    )
}