"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm font-medium text-muted-foreground">Something went wrong.</p>
      <h1 className="max-w-xl text-3xl font-semibold">We could not load this experience.</h1>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
