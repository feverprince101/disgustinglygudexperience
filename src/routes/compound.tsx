import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/compound")({
  component: CompoundRedirect,
});

function CompoundRedirect() {
  useEffect(() => {
    window.location.replace("/compound/index.html");
  }, []);
  return null;
}
