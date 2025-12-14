import { Status } from '@prisma/client';
import { Card, Flex, Text } from '@radix-ui/themes'
import Link from 'next/link';
import React from 'react'

interface Props {
    open: number;
    inProgress: number;
    closed: number;
}


export default function IssueSummary({open, inProgress, closed}: Props) {
    const statuses : {
        label: string;
        value: number;
        status: Status
    }[] = [
        {label: 'Open Issues', value: open, status:"OPEN"},
        {label: 'In_Progress Issues', value: open, status:"IN_PROGRESS"},
        {label: 'Closed Issues', value: open, status:"CLOSED"}
    ]


  return (
    <Flex gap={'4'}>
        {statuses.map(status => (

            <Card key={status.label} >
                <Flex direction={"column"} gap={'1'}>
                    <Link className='text-sm font-medium' href={`/issues/list?status=${status.status}`}>{status.label}</Link>
                    <Text size={'5'} className='font-bold'>{status.value}</Text>
                </Flex>
            </Card>
        )
        )}
    </Flex>
  )
}
