"use client"; // This component needs to be a Client Component to use hooks

import React, { FormEvent, useState } from 'react'
import { Meteors } from "../../components/ui/meteors";

function MusicSchoolContactUs() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log('Submitted:', { email, message });
    }
    return (
        <div>
            <div className='h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0'>
                <div className='p-2 relative z-10 w-full text-center'>
                    <h1 className="mt-20 md:mt-35 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400"
                    >Contact Us</h1>
                    <p className="mt-5 font-normal text-xs md:text-lg text-neutral-300 max-w-lg mx-auto"
                    >We'd love to hear from you. Whether you have a question about our courses, a suggestion, or just want to say hello, feel free to reach out. We're here to help!</p>
                </div>
                <form onSubmit={handleSubmit} className='space-y-4 mt-4'>
                    <input
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder='Your email address'
                        className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-4 bg-neutral-950 placeholder:text-neutral-700"
                        required
                    />
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder='Your message'
                        className="rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full p-4 bg-neutral-950 placeholder:text-neutral-700"
                        rows={5}
                        required
                    ></textarea>
                    <button
                        type="submit"
                        className="px-6 py-2 rounded-lg bg-teal-500 text-white font-medium hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                    > Send message
                    </button>
                </form>
            </div>
            <Meteors number={20} />
        </div>
    )
}

export default MusicSchoolContactUs