import { createFileRoute } from "@tanstack/react-router";
import { MathDefense } from "@/components/math-defense";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <MathDefense />;
}
