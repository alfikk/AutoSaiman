import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-4 text-neutral-600">
        Возможно, она была удалена или вы перешли по неверной ссылке.
      </p>
      <ButtonLink href="/" className="mt-8">
        На главную
      </ButtonLink>
    </main>
  );
}
