import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { SendIcon, LoaderIcon } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

export default function Contact() {

    const [state, handleSubmit, resetForm] = useForm('xvgqerev');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    useEffect(()=> {
        if (state.succeeded) {
            setName('');
            setEmail('');
            setMessage('');

            setShowSuccessMessage(true)
            toast.success('Message sent successfully')

            const timer = setTimeout(() => {
                setShowSuccessMessage(false);

                resetForm();
            }, 60000);

            return () => clearTimeout(timer);

        }
    }, [state.succeeded, resetForm]);  

    return(
        <div className="flex flex-col items-center justify-center px-5">
            <div className="mb-20">
                <h1 className="text-5xl bg-clip-text text-transparent bg-gradient-to-br from-purple-500 via-violet-500 to-pink-500 font-bold">Contact Me</h1>
            </div>
            <Card className="max-w-md w-full bg-no backdrop-blur-xl border-purple-900 border-3 shadow-lg shadow-pink-400 mb-30">
                <CardHeader className="flex flex-col items-center">
                    <CardTitle className="text-3xl lg:text-5xl text-purple-700">Get in Touch</CardTitle>
                    <CardDescription className="text-white text-md mb-5">Fill in the form below.</CardDescription>
                </CardHeader>
                <CardContent>
                    {showSuccessMessage ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center text-white">
                        <h2 className="text-3xl font-bold mb-4">Thanks for the message!</h2>
                        <p>I'll get back to you as soon as I can.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                            <Input 
                                id="name"
                                name="name"
                                type="text"
                                className="text-white border-pink-500"
                                placeholder="John Doe"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={state.submitting}
                            />
                            <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-sm" />
                            <Input 
                                id="email"
                                name="email"
                                type="email"
                                className="text-white border-pink-500"
                                placeholder="johndoe@example.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={state.submitting}
                            />
                            <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm" />
                            <Textarea 
                                id="message"
                                name="message"
                                type="text"
                                className="text-white border-pink-500"
                                placeholder="Write your message here ..."
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                disabled={state.submitting}
                            />
                            <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-sm" />
                            <div>
                                <Button type="submit" className="w-full bg-gradient-to-r via-purple-500 text-black shadow-xl font-bold hover:shadow-pink-400 text-xl mt-10 hover:-translate-y-2 transition-all duration-1000 easeinout" disabled={state.submitting}>
                                    {state.submitting ? 
                                        (
                                            <div className="flex gap-2 items-center">
                                                <LoaderIcon className="animate-spin"/>Submitting
                                            </div>
                                        ) 
                                            : 
                                        (
                                            <div className="flex gap-2 items-center">
                                                <SendIcon className=""/>
                                                Submit
                                            </div>
                                        )}
                                </Button>
                            </div>
                        </form>
                    )}
                </CardContent>
                <CardFooter></CardFooter>
            </Card>
        </div>
    )
}