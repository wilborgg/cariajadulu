"use client";

import { createContext, useContext } from "react";

export const CompareAction = createContext<() => void>(() => {});
export const useOpenCompare = () => useContext(CompareAction);
