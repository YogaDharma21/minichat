import { z } from "zod";
import type { BaseResponse } from "../../../shared/types/response";
import { instanceApiToken } from "../../../shared/utils/axios";

export const groupResponseSchema = z.object({
	lists: z.array(
		z.object({
			id: z.string(),
			photo_url: z.string(),
			name: z.string(),
			type: z.string(),
			total_members: z.number(),
		})
	),
	paid_groups: z.number(),
	free_groups: z.number(),
	total_members: z.number(),
});

export type GroupResponseValues = z.infer<typeof groupResponseSchema>;

export const getGroups = async (): Promise<BaseResponse<GroupResponseValues>> =>
	instanceApiToken.get("/own-groups").then((res) => res.data);
