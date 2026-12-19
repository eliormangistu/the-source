import { apiClient } from "@/lib/api/client";

import { BaseResponse } from "@/lib/api/types";
import { Content } from "./types";

export function getContent(): Promise<BaseResponse<Content>> {
  return apiClient<BaseResponse<Content>>("/content");
}
