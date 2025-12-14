'use client'

import Spinner from '@/app/components/spinner';
import { AlertDialog, Button, Flex } from '@radix-ui/themes'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useState } from 'react';


const router = useRouter();
const [error, setError] = useState(false)
const [isDeleting, setIsDeleting] = useState(false);

export default async function DeleteIssueButton({ issueId }: {issueId: number}) {
  return (<>
  <AlertDialog.Root>
    <AlertDialog.Trigger>
        <Button color='red'>Delete Issue</Button>
    </AlertDialog.Trigger>
    <AlertDialog.Content>
        <AlertDialog.Title>Confirm deletion</AlertDialog.Title>
        <AlertDialog.Description>Are u sure?</AlertDialog.Description>
        <Flex mt='4' gap='3'>
            <AlertDialog.Cancel>
                <Button variant='soft' color='gray'>Cancel</Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
                <Button color='red' onClick={
                    async () => {
                        try{
                        setIsDeleting(true)
                        await axios.delete('/api/issues/' + issueId);
                        router.push('/issues/list');
                        router.refresh();
                    } catch (error) {
                        setIsDeleting(false)
                        setError(true)
                        }
                    }
                } disabled={isDeleting}>Delete Issue {isDeleting && <Spinner/>}</Button>
            </AlertDialog.Action>
        </Flex>
    </AlertDialog.Content>
  </AlertDialog.Root>
  
  <AlertDialog.Root open={error}>
    <AlertDialog.Content>
        <AlertDialog.Title>
            Error
        </AlertDialog.Title>
        <AlertDialog.Description>
            This issue could not be deleted.
        </AlertDialog.Description>
        <Button mt="2" color='gray' variant='soft' onClick={
            () => setError(false)
        }>Ok</Button>
    </AlertDialog.Content>
  </AlertDialog.Root>
 
</>
  )
  
  
}
