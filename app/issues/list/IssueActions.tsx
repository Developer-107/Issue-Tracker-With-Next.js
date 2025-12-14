import Link from 'next/link'
import { Button, Flex } from '@radix-ui/themes'
import React from 'react'
import IssueStatusFilter from './IssueStatusFilter'

export default function IssueActions() {
  return (
    <Flex mb={"5"} justify={"between"}>
      <IssueStatusFilter/>
    <Button className='mb-5!'>  
      <Link href='/issues/new'>New Issue</Link>
      </Button>
      </Flex>
  )
}
