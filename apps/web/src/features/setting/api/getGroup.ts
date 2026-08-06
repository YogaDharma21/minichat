import { z } from "zod";
import type { BaseResponse } from "../../../shared/types/response";
import { instanceApiToken } from "../../../shared/utils/axios";

export const groupResponseSchema = z.object({
	id: z.string(),
	name: z.string(),
	about: z.string(),
	type: z.string(),
	price: z.number(),
	assets: z.array(
		z.object({ id: z.string(), filename: z.string(), file_url: z.string() })
	),
	benefit: z.array(z.string()),
	room: z.object({
		members: z.array(
			z.object({
				user: z.object({ name: z.string(), photo_url: z.string() }),
				joined_at: z.string(),
				role: z.object({role: z.string()})
			})
		),
		_count: z.object({ members: z.number() }),
	}),
	photo_url: z.string(),
});

export type GroupResponseValues = z.infer<typeof groupResponseSchema>;

export const getGroup = async (
	id: string
): Promise<BaseResponse<GroupResponseValues>> =>
	instanceApiToken.get(`/my-groups/${id}`).then((res) => res.data);
