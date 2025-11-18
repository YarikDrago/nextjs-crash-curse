import ExploreBtn from "@/components/ExploreBtn";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

const Page = async () => {
    'use cache';
    // cache for 1 hour this page
    cacheLife('hours')
    const response = await fetch(`${BASE_URL}/api/events`)
    const {events} = await response.json()

    return (
        <section>
            <h1 className={"text-center"}>The Hub for Every Dev <br/> Event you Can't Miss! </h1>
            <p className={"text-center mt-5"}>Hackathons, Meetups and Conferences, All in one Place </p>

            <ExploreBtn/>

            <div className={"mt-20 space-y-7"}>
                <h3>Featured Events</h3>
                <ul
                    className={'events'}
                    style={{listStyle: 'none'}}
                >
                    {events && events.length > 0 && events.map((event: IEvent) => (
                        <li key={event.title}>
                            <EventCard {...event}/>
                        </li>

                    ))}
                </ul>
            </div>
        </section>
    )
}

import React from 'react'
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";
import {IEvent} from "@/database/event.model";
import {cacheLife} from "next/cache";

export default Page
