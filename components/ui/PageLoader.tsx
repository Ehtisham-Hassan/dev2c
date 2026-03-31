"use client";

import { ReactNode } from "react";

/* Loader removed — it added unnecessary delay and felt template-like.
   LoaderProvider now just renders children directly. */
export function LoaderProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export const useLoaderDone = () => true;
export default function PageLoader() {
  return null;
}
