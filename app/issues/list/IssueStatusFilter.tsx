'use client'

import { Select } from '@radix-ui/themes'
import { Label } from '@radix-ui/themes/components/context-menu'
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react'

const statuses: { label: string, value?: string}[] = [
    { label: "All"},
    { label: "Open", value: "OPEN" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "Closed", value: "CLOSED" }
];

export default function IssueStatusFilter() {
    const router = useRouter();
    const searchParams = useSearchParams();

  return (
    <Select.Root defaultValue={searchParams.get("status") || ''} onValueChange={(status) => {
        const params = new URLSearchParams();
        if(status) params.append('status', status);
        if(searchParams.get('orderBy'))
            params.append('orderBy', searchParams.get('orderBy')!)

        const query = params.size ? '?' + params.toString() : '';
        router.push('/issues/list' + query)
    }
    }>
        <Select.Trigger>
            <Select.Content>
                {statuses.map((status) => (
                    <Select.Item key={status.value} value={status.value || ""}>
                        {status.label}
                    </Select.Item>
                ))}
            </Select.Content>
        </Select.Trigger>
    </Select.Root>
  )
}
