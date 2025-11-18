'use client'

import React, {useState} from 'react';
import {createBooking} from "@/lib/actions/booking.actions";
import posthog from "posthog-js";

const BookEvent = ({eventId, slug}: { eventId: string, slug: string }) => {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { success, error } = await createBooking({eventId, slug, email})

        if(success){
            setSubmitted(true)
            posthog.capture('event_booked', {eventId, slug, email})
        } else {
            console.error('Booking creation failed', error)
            posthog.captureException('Booking creation failed')
        }
        e.preventDefault();
        setTimeout(() => {
            setSubmitted(true)
        }, 1000)
    }

    return (
        <div id={'book-event'}>
            {submitted ? (
                <p className={'text-sm'}>Thank you for signing up!</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor={'email'}>Email Address</label>
                        <input
                            type={'email'}
                            id={'email'}
                            value={email}
                            placeholder={'Enter your email'}
                            onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <button type={'submit'} className={'button-submit'}>Submit</button>
                </form>
            )}
        </div>
    );
};

export default BookEvent;