import { z } from "zod";
import type { BaseResponse } from "../../../shared/types/response";
import { instanceApiAdminToken } from "../../../shared/utils/axios";

export const withdrawResponseSchema = z.object({
    id: z.string(),
    user_id: z.string(),
    amount: z.number(),
    bank_name: z.string(),
    bank_account_number: z.string(),
    bank_account_name: z.string(),
    status: z.string(),
    proof: z.null(),
    created_at: z.string(),
});

export type WithdrawResponseValues = z.infer<typeof withdrawResponseSchema>;


export const getWithdraw = async (): Promise<
    BaseResponse<WithdrawResponseValues[]>
> => instanceApiAdminToken.get("/admin/payouts").then((res) => res.data);
