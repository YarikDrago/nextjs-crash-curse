import {NextRequest, NextResponse} from "next/server";
import connectDB from "@/lib/mongodb";
import Event from '@/database/event.model'
import { v2 as cloudinary } from 'cloudinary';

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const formData = await req.formData();

        let event;

        try {
            // Convert FormData to JSON
            event = Object.fromEntries(formData.entries());
        } catch (e) {
            return NextResponse.json({message: 'Invalid JSON format'}, {status: 400})
        }

        // Get uploaded image file
        const file = formData.get('image') as File;

        if (!file) {
            return NextResponse.json({message: 'Image file is required'}, {status: 400})
        }

        let tags = JSON.parse(formData.get('tags') as string)
        let agenda = JSON.parse(formData.get('agenda') as string)

        // If image exist then convert it into buffer (Blob)
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({resource_type: 'image', folder: 'DevEvent'}, (error, result) => {
                if (error) reject(error)
                resolve(result)
            }).end(buffer)
        })

        // Add image to the event object
        event.image = (uploadResult as {secure_url: string}).secure_url;

        // Create event in MongoDB
        const createdEvent = await Event.create({
            ...event,
            tags: tags, // overwrite tags with the new tags array
            agenda: agenda
        })

        return NextResponse.json({message: 'Event created succsessfully', event: createdEvent}, {status: 201})
    } catch (e) {
        console.error(e)
        return NextResponse.json({
                message: 'Event Creation Failed', error:
                    e instanceof Error ? e.message : 'Unknown'
            },
            {status: 500}
        )
    }
}

export async function GET(){
    try{
        await connectDB();

        const events = await Event.find().sort({createdAt: -1});

        return NextResponse.json({message: 'Events fetched successfully', events}, {status: 200})
    } catch (e) {
        return NextResponse.json({message: 'Event fetching failed', error: e}, {status: 500})
    }
}