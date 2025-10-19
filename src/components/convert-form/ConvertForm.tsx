"use client";
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type Props = {
  accept?: string;
  outputOptions: string[];
  routeLabel?: string;
};

export default function ConvertForm({
  accept,
  outputOptions,
  routeLabel,
}: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [outputFormat, setOutputFormat] = useState(outputOptions[0]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return setMessage("Please choose a file");
    setLoading(true);
    setMessage(null);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch(
        `/api/convert?output_format=${encodeURIComponent(outputFormat)}`,
        {
          method: "POST",
          body: fd,
        }
      );

      if (res.ok) {
        const ct = res.headers.get("content-type") || "";
        if (ct.includes("application/json")) {
          const json = await res.json();
          if (json.downloadUrl) {
            window.location.href = json.downloadUrl;
          } else {
            setMessage("Conversion completed (no download URL returned)");
          }
        } else {
          // treat as binary blob and download
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `converted.${outputFormat}`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          setMessage("Conversion completed");
        }
      } else {
        const text = await res.text();
        setMessage("Conversion failed: " + text);
      }
    } catch (err: unknown) {
      console.error(err);
      setMessage("Error during conversion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">
          {routeLabel ?? "File"}
        </label>
        <input
          type="file"
          accept={accept}
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="mt-1"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Output format</label>
        <select
          value={outputFormat}
          onChange={(e) => setOutputFormat(e.target.value)}
          className="mt-1"
        >
          {outputOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Button type="submit" disabled={loading}>
          {loading ? "Converting…" : "Convert"}
        </Button>
      </div>

      {message && (
        <div className="text-sm text-muted-foreground">{message}</div>
      )}
    </form>
  );
}
