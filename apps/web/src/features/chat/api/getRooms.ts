import { z } from "zod";
import { instanceApiToken } from "../../../shared/utils/axios";
import type { BaseResponse } from "../../../shared/types/response";

export const roomResponseSchema = z.object({
    id: z.string(),
    name: z.string(),
    is_group: z.boolean(),
    created_by: z.string(),
    created_at: z.string(),
    messages: z.array(
        z.object({
            content: z.string(),
            type: z.string(),
            user: z.object({ name: z.string(), photo_url: z.string() }),
            created_at: z.string(),
            content_url: z.string(),
        })
    ),
    members: z.array(
        z.object({
            user: z.object({ id: z.string(), name: z.string(), photo_url: z.string() }),
        })
    ),
    group: z.object({ name: z.string(), photo_url: z.string() }).nullable(),
})

export type RoomResponseValues = z.infer<typeof roomResponseSchema>;

export const getRooms = (): Promise<BaseResponse<RoomResponseValues[]>> =>
	instanceApiToken.get("/chat/rooms").then((res) => res.data);
