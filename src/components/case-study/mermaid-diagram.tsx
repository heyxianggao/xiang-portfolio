"use client";

import { useEffect, useId } from "react";
import mermaid from "mermaid";

let initialized = false;

function ensureMermaidInit() {
  if (initialized) {
    return;
  }

  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    themeVariables: {
      primaryColor: "#0059ca",
      primaryTextColor: "#ffffff",
      primaryBorderColor: "#9bc5ff",
      lineColor: "#9bc5ff",
      secondaryColor: "#0f75f2",
      tertiaryColor: "#0050b5",
      fontFamily: "ui-serif, Georgia, serif",
    },
    flowchart: { curve: "basis" },
  });

  initialized = true;
}

export function MermaidDiagram({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    ensureMermaidInit();
    mermaid.run({
      nodes: [document.getElementById(id) as HTMLElement],
    });
  }, [chart, id]);

  return (
    <div className="overflow-x-auto">
      <pre id={id} className="mermaid">
        {chart}
      </pre>
    </div>
  );
}
