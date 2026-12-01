"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => undefined;

export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getCurrentYear, getServerYear);

  return <span>{year}</span>;
}
