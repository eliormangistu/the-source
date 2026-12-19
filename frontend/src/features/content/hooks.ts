"use client";

import { useContext } from "react";

import { ContentContext } from "./ContentContext";
import { ContentContextValue } from "./types";

export function useContent(): ContentContextValue {
  return useContext(ContentContext);
}
