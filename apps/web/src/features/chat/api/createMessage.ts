import { z } from "zod";
import type { BaseResponse } from "../../../shared/types/response";
import { instanceApiToken } from "../../../shared/utils/axios";

export const messageResponseSchema = z.object({
	id: z.string(),
	room_id: z.string(),
	sender_id: z.string(),
	content: z.string(),
	type: z.string(),
	created_at: z.string(),
});

export type MessageResponseValues = z.infer<typeof messageResponseSchema>;

export const createMessage = async (
	data: FormData
): Promise<BaseResponse<MessageResponseValues>> =>
	instanceApiToken.post("/chat/rooms/messages", data).then((res) => res.data);
