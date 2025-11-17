import { NextResponse } from 'next/server';

export async function GET() {
    console.log('test request was made')
    return NextResponse.json(
        { message: 'test request was completed' },
        { status: 200 }
    );
}
