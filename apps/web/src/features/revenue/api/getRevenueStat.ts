import { z } from "zod";
import type { BaseResponse } from "../../../shared/types/response";
import { instanceApiToken } from "../../../shared/utils/axios";

export const revenueResponseSchema = z.object({
	balance: z.number(),
	total_vip_groups: z.number(),
	total_vip_members: z.number(),
	total_revenue: z.number(),
	latest_members: z.array(
		z.object({
			id: z.string(),
			owner_id: z.string(),
			user_id: z.string(),
			group_id: z.string(),
			price: z.number(),
			type: z.string(),
			created_at: z.string(),
			user: z.object({ name: z.string(), photo_url: z.string() }),
			group: z.object({ name: z.string(), photo_url: z.string() }),
		})
	),
	transactionsPerMonths: z.record(z.number()),
});

export type RevenueResponseValues = z.infer<typeof revenueResponseSchema>;

export const getRevenueStat = async (): Promise<
	BaseResponse<RevenueResponseValues>
> => instanceApiToken.get("/revenue").then((res) => res.data);
