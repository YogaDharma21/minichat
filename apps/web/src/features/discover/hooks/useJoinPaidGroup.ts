import { useMutation } from "@tanstack/react-query";
import { joinPaidGroup } from "../api/joinPaidGroup";
import type { JoinGroupValues } from "../utils/schema";

export const useJoinPaidGroup = () => {
    const { mutateAsync, isPending, isError, error } = useMutation({
        mutationFn: (data: JoinGroupValues) => joinPaidGroup(data),
    });

    return {
        mutateAsync,
        isPending,
        isError,
        error,
    };
};
