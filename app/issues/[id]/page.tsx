import { prisma } from '@/prisma/client'
import { notFound } from 'next/navigation'
import { Box, Flex, Grid } from '@radix-ui/themes'
import EditIssueButton from './EditIssueButton'
import IssueDetails from './IssueDetails'
import DeleteIssueButton from './DeleteIssueButton'
import { getServerSession } from 'next-auth'
import authOptions from '@/app/auth/AuthOptions'
import AssigneeSelect from './AssigneeSelect'
import { object } from 'zod'

interface Props {
    params: {id: string}
}

export const dynamic = "force-dynamic"

export default async function IssueDetailPage({params} : Props) {
    const session = await getServerSession(authOptions)


    const issue = await prisma.issue.findUnique({
            where: {id: parseInt(params.id)}
        })

    if(!issue)
        return notFound();

  return (
    <Grid columns={{initial:"1", sm: "5"}} gap="5">
        <Box className='md:col-span-4'>
            <IssueDetails issue={issue}/>
        </Box>
        {session && <Box>
            <Flex direction="column" gap="4">
            <AssigneeSelect issue={issue}/>
            <EditIssueButton issueId={issue.id} />
            <DeleteIssueButton issueId={issue.id} />
            </Flex>
        </Box>}
    </Grid>
  )
}



export async function generateMetadata({ params }: Props){
    const issue = await prisma.issue.findUnique({
        where: {id: parseInt(params.id)}
    
    })

    return {
        title: issue?.title,
        description: "Details of issue" + issue?.id
    }
}
  
