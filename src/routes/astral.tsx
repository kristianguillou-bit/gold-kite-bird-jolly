import { createFileRoute } from "@tanstack/react-router";
import { AstralSite } from "@/components/astral/site";
import "@/astral.css";

export const Route = createFileRoute("/astral")({
  head: () => ({
    meta: [
      { title: "Astral — Applied intelligence" },
      {
        name: "description",
        content:
          "Astral builds agents, voice, and a private model layer. A studio page with a field that bends when you move.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500&display=swap",
      },
    ],
  }),
  component: AstralSite,
});
