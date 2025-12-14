import { NextRequest, NextResponse } from "next/server";
import { prisma } from '@/prisma/client'
import { createIssueSchema } from "../../validationSchema";
import { getServerSession } from 'next-auth'
import authOptions from '@/app/auth/AuthOptions'

export async function POST(request: NextRequest){
       const session = await getServerSession(authOptions)
       if (!session)
        return NextResponse.json({}, { status:401 })

    const reqBody = await request.json();
    const parsedBody = createIssueSchema.safeParse(reqBody);
    if(!parsedBody.success){
        return new Response(JSON.stringify({errors: parsedBody.error.errors}), {status: 400});
    }


 const newIssue = await prisma.issue.create({
    data: {
        title: parsedBody.data.title,
        description: parsedBody.data.description,}
    })
    
    return NextResponse.json(newIssue, {status: 201});
}