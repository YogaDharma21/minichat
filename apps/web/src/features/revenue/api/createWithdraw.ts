import { z } from "zod";
import { instanceApiToken } from "../../../shared/utils/axios";

export const withdrawSchema = z.object({
    amount: z.number().min(1, "Amount must be grater than 0"),
    bank_name: z.string().min(1, "Bank Name must be selected"),
    bank_account_number: z.number().min(1, "Bank account number must be filled"),
    bank_account_name: z.string().min(1, "Bank account name must be filled")
})

export type WithdrawValues = z.infer<typeof withdrawSchema>

export const createWithdraw = async (data: WithdrawValues) =>
	instanceApiToken.post("/payouts", data).then((res) => res.data);
