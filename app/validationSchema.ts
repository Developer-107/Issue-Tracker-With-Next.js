import { z } from "zod";

export const createIssueSchema = z.object({
    title: z.string().min(1).max(100),
    description: z.string().min(10).max(1000),
});

export const patchIssueSchema = z.object({
    title: z.string().min(1).max(100).optional(),
    description: z.string().min(10).max(1000).optional(),
    assignedToUserId: z.string().min(1).max(255).optional().nullable(),
});
