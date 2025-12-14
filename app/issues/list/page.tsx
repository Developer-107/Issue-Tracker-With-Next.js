import Link from 'next/link'
import { prisma } from '@/prisma/client'
import { Table } from '@radix-ui/themes'
import IssueStatusBadge from '../../components/IssueStatusBadge'
import IssueActions from './IssueActions'
import { Issue, Status } from '@prisma/client'
import { ArrowUpIcon } from '@radix-ui/react-icons'
import Pagination from '@/app/components/Pagination'
import { Metadata } from 'next'

export default async function IssuesPage({ searchParams} : {searchParams : { 
  status: Status, 
  orderBy: keyof Issue,
  page: string 
  }}) {
      const columns: { 
      label: string, 
      value: keyof Issue,
      className?: string
     }[] = [
      {label: "Issue", value: "title"},
      {label: "Status", value: "status", className: 'hidden md:table-cell'},
      {label: "Created", value: "status", className: 'hidden md:table-cell'}
    ]

    const statuses = Object.values(Status);
    const status = statuses.includes(searchParams.status) ? searchParams.status : undefined;

    const orderBy = columns.map(column => column.value).includes(searchParams.orderBy) ? { [searchParams.orderBy]:'asc'} : undefined;

    const page = parseInt(searchParams.page) || 1;
    const pageSize = 10;



  const issues = await prisma.issue.findMany({
    where: { status: searchParams.status },
    orderBy,
    skip: (page-1) * pageSize,
    take: pageSize
  });
  
  const issueConst = await prisma.issue.count({
    where: {status}
  })

  return (
    <div>
      <div className='mb-5'>
      <IssueActions />
      <Table.Root variant='surface'>
        <Table.Header>

          <Table.Row>
            {columns.map(column=> <Table.ColumnHeaderCell key={column.value} className={column.className}><Link href={{
              query: {...searchParams, orderBy: column.value}
            }}>{column.label}</Link>
            {column.value === searchParams.orderBy && <ArrowUpIcon className='inline'/>}</Table.ColumnHeaderCell> )}
     
        </Table.Row>
    </Table.Header>

    <Table.Body>
      {issues.map(issue => (
      <Table.Row key={issue.id}>
        
          <Table.Cell>
            <Link href={`/issues/${issue.id}`}>
              {issue.title}
            </Link>
        <div className='block md:hidden'>
        <IssueStatusBadge status={issue.status} />
        </div>
       </Table.Cell>
        <Table.Cell className='hidden md:table-cell'>
          <IssueStatusBadge status={issue.status}/>
          </Table.Cell>
        <Table.Cell className='hidden md:table-cell'>{issue.createdAt.toDateString()}</Table.Cell>
      </Table.Row>
      ))}

    </Table.Body>
      </Table.Root>
      <Pagination pageSize={pageSize} currentPage={page} itemCount={issueConst}/>
    
    
    
    
    </div>
    </div>
  )
}



export const metadata: Metadata={
  title: 'Issue Tracker - Issue List',
  description: 'View all project issues'
}
