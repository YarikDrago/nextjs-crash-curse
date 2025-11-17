import {NextRequest, NextResponse} from "next/server";
import connectDB from "@/lib/mongodb";
import Event from '@/database/event.model'

type RouteParams = {
    params: Promise<{ slug: string }>
}

export async function GET(
    req: NextRequest,
    {params}: RouteParams
): Promise<NextResponse> {
    try {
        await connectDB();

        const {slug} = await params;

        // Validate slug parameters
        if (!slug || typeof slug !== 'string' || slug.trim() === "") {
            return NextResponse.json({message: "Invalid or missing slug parameter"}, {status: 400})
        }

        // change name of event to URL friendly
        const sanitizedSlug = slug.trim().toLowerCase()

        // Query event by slug
        const event = await Event.findOne({slug: sanitizedSlug}).lean();

        if (!event) {
            return NextResponse.json(
                {message: `Event with slug ${sanitizedSlug} not found`}, {status: 404}
            )
        }

        return NextResponse.json(
            {message: 'Event fetched successfully', event}, {status: 200}
        )
    } catch (e) {
        if (process.env.NODE_ENV === 'development') {
            console.error("Error fetching event by slug", e)
        }

        if (e instanceof Error) {
            if (e.message.includes("MONGODB_URI")) {
                return NextResponse.json(
                    {message: 'DB configuration error'},
                    {status: 500}
                )
            }
        }

        return NextResponse.json(
            {message: "An unexpected error occurred"}, {status: 500}
        )
    }
}