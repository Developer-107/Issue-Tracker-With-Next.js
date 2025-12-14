'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic';
import { Button, Callout, TextArea, TextField } from "@radix-ui/themes";
import "easymde/dist/easymde.min.css";
import { useForm, Controller} from "react-hook-form"
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { createIssueSchema } from '@/app/validationSchema';
import { z } from 'zod';
import Spinner from '@/app/components/spinner';
import { Issue } from '@/generated/prisma';
import SimpleMDE from "react-simplemde-editor";

type issueFormData = z.infer<typeof createIssueSchema>;



export default function IssueForm({issue}: {issue?: Issue}) {
  const router = useRouter();
  const {register, control, handleSubmit, formState:{errors}} = useForm<issueFormData>({
    resolver: zodResolver(createIssueSchema)
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false)


  
  return (
    <div className='max-w-xl '>
      {error && <Callout.Root color='red' className='mb-5'>
          <Callout.Text>
              {error}		
          </Callout.Text>
        </Callout.Root>}
    <form className='space-y-3' onSubmit={handleSubmit(async (data) => {
      try {
        setIsSubmitting(true)
        if (issue)
          await axios.patch("/api/issues" + issue.id, data)
        else
         await axios.post('/api/issues', data);
         router.push('/issues/list')
         router.refresh();
      } catch (error) {
        setIsSubmitting(false)
        setError('Failed to create issue. Please try again.');
      }
     
       })}>
        <TextField.Root defaultValue={issue?.title} placeholder='title' {...register('title')} />
        {errors.title && <p className='text-red-500 text-sm'>{errors.title.message}</p>}
        <Controller
          defaultValue={issue?.description}
          name='description'
          control={control}
          render={({field}) => (
        <SimpleMDE placeholder='Description' {...field} /> )} />
        {errors.description && <p className='text-red-500 text-sm'>{errors.description.message}</p>}
        <Button disabled={isSubmitting}>
          {issue ? 'Update Issue' : 'Submit New Issue'} {''}
          {isSubmitting && <Spinner/>}</Button>

    </form>
    </div>
  )
}
