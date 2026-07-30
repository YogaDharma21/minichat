import { z } from "zod";
import { instantApiToken } from "../../../shared/utils/axios";
import type { BaseResponse } from "../../../shared/types/response";

export const discoverPeoplesSchema = z.array(
	z.object({ id: z.string(), name: z.string(), photo_url: z.string(), created_at: z.string() })
);

export type DiscoverPeoplesValues = z.infer<typeof discoverPeoplesSchema>;

export const getDiscoverPeoples = (
	query = ""
): Promise<BaseResponse<DiscoverPeoplesValues>> =>
	instantApiToken.get(`/peoples?name=${query}`).then((res) => res.data);
