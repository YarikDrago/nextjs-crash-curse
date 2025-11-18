import React from 'react';
import {notFound} from "next/navigation";
import Image from "next/image";
import BookEvent from "@/components/BookEvent";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({icon, alt, label}: { icon: string, alt: string, label: string }) => {
    return (
        <div className={'flex-row-gap-2 items-center'}>
            <Image src={icon} alt={alt} width={17} height={17}/>
            <p>{label}</p>
        </div>
    )
}

const EventDetailsPage = async ({params}: { params: Promise<{ slug: string }> }) => {
    const {slug} = await params;
    const request = await fetch(`${BASE_URL}/api/events/${slug}`)
    const {event} = await request.json()

    if (!event) return notFound();

    const {
        description,
        image,
        overview,
        date,
        time,
        location,
        mode,
        agenda,
        audience,
        tags,
        organizer
    } = event

    const bookings = 10;

    const EventAgenda = ({agendaItems}: { agendaItems: string[] }) => {
        return (
            <div className={'agenda'}>
                <h2>Agenda</h2>
                <ul>
                    {agendaItems.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        )
    }

    const EventTags = ({tags}: {tags: string[]}) => {
        return (
            <div className={'flex flex-row gap-2 flex-wrap'}>
                {tags.map((tag, index) => (
                    <div
                        key={index}
                        className={'pill'}
                    >{tag}</div>
                ))}
            </div>
        )
    }

    return (
        <section id={'event'}>
            {/*<h1>Event details: <br/> {slug}</h1>*/}
            <div className={'header'}>
                <h1>Event Description</h1>
                <p>{description}</p>
            </div>
            <div className={'details'}>
                {/* Left Side - Event Content */}
                <div className={'content'}>
                    <Image src={image} alt={'event Banner'} width={800} height={800} className={'banner'}/>
                    <section className={'flex-col-gap-2'}>
                        <h2>Overview</h2>
                        <p>{overview}</p>
                    </section>
                    <section className={'flex-col-gap-2'}>
                        <h2>Event Details</h2>
                        <EventDetailItem icon={'/icons/calendar.svg'} alt={'calendar'} label={date}/>
                        <EventDetailItem icon={'/icons/clock.svg'} alt={'clock'} label={time}/>
                        <EventDetailItem icon={'/icons/pin.svg'} alt={'pin'} label={location}/>
                        <EventDetailItem icon={'/icons/mode.svg'} alt={'mode'} label={mode}/>
                        <EventDetailItem icon={'/icons/audience.svg'} alt={'audience'} label={audience}/>
                    </section>
                    <EventAgenda agendaItems={JSON.parse(agenda[0])}/>
                    <section className={'flex-col-gap-2'}>
                        <h2>About the Organizer</h2>
                        <p>{organizer}</p>
                    </section>
                    <EventTags tags={JSON.parse(tags[0])}/>
                </div>
                {/* Right Side - Booking Form */}
                <aside className={'booking'}>
                    <div className={'signup-card'}>
                        <h2>Book your Spot</h2>
                        {bookings > 0 ? (
                            <p className={'text-sm'}>
                                Join {bookings} people who has already booked their spot!
                            </p>
                        ): (<p className={'text-sm'}>Be the first to book your spot!</p>)}
                        <BookEvent/>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default EventDetailsPage;