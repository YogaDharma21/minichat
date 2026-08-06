import { z } from "zod";

export const createGroupSchema = z.object({
    name: z.string().min(3),
    type: z.enum(['FREE', "PAID"], {message: "Please select type"}),
    about: z.string().min(5),
    price: z.string().min(1, {message: "Please input price"}).optional(),
    benefits: z.array(
        z.object({
            benefit: z.string().min(3)
        })
    ).optional(),
    thumbnail: z.any().refine((file: File) => file?.type.startsWith("image/"), {message: "File must be an image"}),
    assets: z.array(
        z.object({
            asset: z.any().refine((file: File) => file?.type.startsWith("image/"), {message: "File must be an image"})
        })
    ).optional()
})

export const updateGroupSchema = createGroupSchema.partial({
    thumbnail: true
})

export type CreateGroupValues = z.infer<typeof createGroupSchema>
export type UpdateGroupValues = z.infer<typeof updateGroupSchema>