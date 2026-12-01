"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const SNIPPETS: Record<"TypeScript" | "Python" | "cURL", string> = {
  TypeScript: `import { Setica } from "@setica/sdk";

const client = new Setica({
  apiKey: process.env.SETICA_API_KEY,
  baseUrl: "https://api.setica.in/v1",
});

// Text, Image, Video, Voice & Vision through one client
const res = await client.responses.create({
  model: "setica-nexus-2",
  modalities: ["text", "vision"],
  input: "Summarize system telemetry and generate an architectural diagram.",
});

console.log(res.output_text);`,
  Python: `import os
from setica import Setica

client = Setica(
    api_key=os.environ["SETICA_API_KEY"],
    base_url="https://api.setica.in/v1",
)

res = client.responses.create(
    model="setica-nexus-2",
    modalities=["text", "vision"],
    input="Summarize system telemetry and generate an architectural diagram.",
)

print(res.output_text)`,
  cURL: `curl https://api.setica.in/v1/responses \\
  -H "Authorization: Bearer $SETICA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "setica-nexus-2",
    "modalities": ["text", "vision"],
    "input": "Summarize system telemetry and generate an architectural diagram."
  }'`,
};

export function ApiCodeSnippet() {
  const [tab, setTab] = useState<"TypeScript" | "Python" | "cURL">("TypeScript");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[tab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  return (
    <div className="compute-surface rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between border-b hairline-divider px-4 py-3 bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <div className="flex items-center gap-1">
            {(["TypeScript", "Python", "cURL"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setTab(lang)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  tab === lang
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border hairline-divider px-2.5 py-1 text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 text-xs sm:text-sm leading-relaxed font-mono text-slate-200">
        <code>{SNIPPETS[tab]}</code>
      </pre>
    </div>
  );
}
