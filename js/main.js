import { renderContent } from "./render.js";
import { initScrollEffects } from "./reveal.js";

// Render first so scroll effects can observe the generated elements.
renderContent();
initScrollEffects();
