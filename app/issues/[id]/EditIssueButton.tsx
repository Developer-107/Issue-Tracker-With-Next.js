import { Pencil2Icon } from '@radix-ui/react-icons'
import { Button, Link } from '@radix-ui/themes'
import React from 'react'

export default function EditIssueButton({ issueId }: { issueId: number}) {
  return (
    <Button>
            <Pencil2Icon />
            <Link href={`/issues/edit/${issueId}`}>Edit Issue</Link>  
            </Button>
  )
}
