import { instanceApiToken } from "../../../shared/utils/axios";

export const createRoom = async (user_id: string) =>
	instanceApiToken.post("/chat/rooms", { user_id }).then((res) => res.data);
