import * as z from "zod";

export const PlanCreate = z.object({
  name: z.string(),
  amount: z.number(),
  interval: z.string(),
  description: z.boolean().optional()
});

export const PlanUpdate = z.object({
  name: z.string().optional(),
  amount: z.number().optional(),
  interval: z.string().optional(),
  update_existing_subscriptions: z.boolean().optional()
});

export const Transaction = z.object({
  email: z.email(),
  amount: z.number(),
  plan: z.string()
})