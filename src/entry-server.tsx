import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "./App.tsx";
import { renderSeoBlock } from "./seo/documentHead.ts";

export function render(url: string) {
  const html = renderToString(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  return { html, head: renderSeoBlock(url) };
}
