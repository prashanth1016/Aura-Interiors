"use client";

import { useState, useCallback, type ReactNode } from "react";
import LoadingScreen from "@/components/animations/loading-screen";

interface ClientShellProps {
  children: ReactNode;
}

export default function ClientShell({ children }: ClientShellProps) {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <LoadingScreen onComplete={handleLoadingComplete} />
      {!isLoading && <div className="relative w-full">{children}</div>}
    </>
  );
}
