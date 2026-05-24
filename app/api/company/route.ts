import { db } from "@/lib/db";
import { auth } from '@clerk/nextjs/server'
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { userId } = await auth();
        const data = await req.json()

        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const comapany = await db.company.create({
            data: {
                userId,
                description: "",
                ...data,
            },
        });

        return NextResponse.json(comapany)
    } catch (error) {
        console.log("[COMPANY]", error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
