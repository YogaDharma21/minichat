import { z } from "zod";
import type { BaseResponse } from "../../../shared/types/response";
import { instanceApiToken } from "../../../shared/utils/axios";

export const roomGroupSchema = z.object({
  name: z.string(),
  type: z.string(),
  assets: z.array(
    z.object({ id: z.string(), group_id: z.string(), filename: z.string(), file_url: z.string() })
  ),
  benefit: z.array(z.string()),
  room: z.object({ _count: z.object({ members: z.number() }) }),
  photo_url: z.string(),
  about: z.string()
})

export const memberSchema = z.object({
  user: z.object({ id: z.string(), name: z.string(), photo_url: z.string() }),
  role: z.object({ role: z.string() }),
  joined_at: z.string()
})

export const messageSchema = z.object({
  content: z.string(),
  type: z.string(),
  user: z.object({
    id: z.string(),
    name: z.string(),
    photo_url: z.string(),
  }),
  created_at: z.string(),
  content_url: z.string(),
})

export const roomResponseSchema = z.object({
	id: z.string(),
	is_group: z.boolean(),
	messages: z.array(
    messageSchema
	),
	group: roomGroupSchema,
	members: z.array(
		memberSchema
	),
});

export type RoomResponseValues = z.infer<typeof roomResponseSchema>;
export type RoomGroupValues = z.infer<typeof roomGroupSchema>
export type MessageValues = z.infer<typeof messageSchema>
export type MemberValues = z.infer<typeof memberSchema>

export const getRoom = async (
	id: string
): Promise<BaseResponse<RoomResponseValues>> =>
	instanceApiToken.get(`/chat/rooms/${id}`).then((res) => res.data);
