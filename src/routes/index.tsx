import { createFileRoute } from "@tanstack/react-router";
import { MorpheHome } from "@/components/morphe/MorpheHome";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return <MorpheHome />;
}
