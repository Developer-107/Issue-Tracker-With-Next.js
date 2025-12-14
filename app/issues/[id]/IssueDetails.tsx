import IssueStatusBadge from '@/app/components/IssueStatusBadge'
import { Issue } from '@/generated/prisma'
import { Card, Flex, Heading, Text } from '@radix-ui/themes'
import React from 'react'
import Markdown from 'react-markdown'


export default function IssueDetails({ issue }: { issue: Issue}) {
  return (
    <div><Heading>{issue.title}</Heading>
        <Flex className='space-x-3' my="2">
        <IssueStatusBadge status={issue.status}/>
        <Text>{issue.description}</Text>
        </Flex>
        <Card className='prose max-w-full mt-5'>
            <Markdown>{issue.createdAt.toDateString()}</Markdown></Card></div>
  )
}
