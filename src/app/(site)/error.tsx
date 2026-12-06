"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function SiteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // TODO: отправлять в сервис мониторинга (Sentry и т.п.)
    console.error(error);
  }, [error]);

  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Что-то пошло не так</h1>
      <p className="mt-4 text-neutral-600">
        Попробуйте обновить страницу или зайдите позже.
      </p>
      <Button className="mt-8" onClick={() => retry()}>
        Попробовать снова
      </Button>
    </Container>
  );
}
