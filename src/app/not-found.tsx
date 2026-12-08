import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-4 text-muted">
        Возможно, она была удалена или вы перешли по неверной ссылке.
      </p>
      <ButtonLink href="/" className="mt-8">
        На главную
      </ButtonLink>
    </main>
  );
}
