import { z } from "zod";

export const withdrawSchema = z.object({
    amount: z.string().min(1, "Amount must be grater than 0"),
    bank_name: z.string().min(1, "Bank Name must be selected"),
    bank_account_number: z.string().min(1, "Bank account number must be filled"),
    bank_account_name: z.string().min(1, "Bank account name must be filled")
})

export type WithdrawValues = z.infer<typeof withdrawSchema>

