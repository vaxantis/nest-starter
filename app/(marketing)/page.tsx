import { starterConfig } from "@/starter.config";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
      <h1 className="text-4xl sm:text-5xl">{starterConfig.name}</h1>
      <p className="mt-4 text-muted">Coming soon</p>
    </main>
  );
}
