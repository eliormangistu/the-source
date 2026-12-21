import { apiClient } from "@/lib/api/client";

import { BaseResponse } from "@/lib/api/types";
import { UserData } from "./types";

export function getCurrentUser(): Promise<BaseResponse<UserData>> {
  return apiClient<BaseResponse<UserData>>("/users/get_user");
}

export function updateUseraccount(
  formData: FormData,
): Promise<BaseResponse<UserData>> {
  return apiClient<BaseResponse<UserData>>("/users/update_user_account", {
    method: "PATCH",
    body: formData,
  });
}

export function deleteUserAvatar(): Promise<BaseResponse<unknown>> {
  return apiClient<BaseResponse<unknown>>("/users/delete_user_avatar", {
    method: "DELETE",
  });
}
