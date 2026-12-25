import { createRoot } from "react-dom/client";
import { HomePage } from "../src/components/landing/home-page";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");
createRoot(root).render(<HomePage />);
