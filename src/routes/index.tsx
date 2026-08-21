import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ramcharan Reddy Eluri — Software Developer Portfolio" },
      { name: "description", content: "Portfolio of Ramcharan Reddy Eluri, a Computer Science graduate and Software Developer specializing in full-stack development, Python, and data analytics." },
      { property: "og:title", content: "Ramcharan Reddy Eluri — Software Developer" },
      { property: "og:description", content: "Full-stack developer, Python engineer, and data analytics enthusiast based in Hyderabad, India." },
      { property: "og:type", content: "profile" },
    ],
  }),
  component: Portfolio,
});
