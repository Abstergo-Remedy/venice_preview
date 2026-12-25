import { createFileRoute } from "@tanstack/react-router";
import { MediaStudio } from "@/components/studio/media-studio";
import "@/studio.css";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Venice Media Studio" },
      {
        name: "description",
        content:
          "Bring-your-own-key workspace for Venice image and video models. The key stays in this tab.",
      },
      { name: "theme-color", content: "#080808" },
    ],
  }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <div className="vms">
      <MediaStudio />
    </div>
  );
}
