import { z } from "zod";
import { instanceApiToken } from "../../../shared/utils/axios";
import type { JoinGroupValues } from "../utils/schema";
import type { BaseResponse } from "../../../shared/types/response";

export const joinPaidGroupSchema = z.object({ token: z.string(), redirect_url: z.string() })

export type JoinPaidGroupValues = z.infer<typeof joinPaidGroupSchema>

export const joinPaidGroup = (data: JoinGroupValues): Promise<BaseResponse<JoinPaidGroupValues>> =>
    instanceApiToken.post("/transactions", data).then((res) => res.data);
