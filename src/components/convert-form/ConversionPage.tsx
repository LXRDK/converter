"use client";
import * as React from "react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ALL_FORMATS = ["mp3", "wav", "mp4", "webm", "avi"];

export default function ConversionPage({ label }: { label: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [outputFormat, setOutputFormat] = useState(ALL_FORMATS[0]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [convertedFiles, setConvertedFiles] = useState<
    { name: string; url: string }[]
  >([]);
  const [lastFailed, setLastFailed] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFile(e.target.files?.[0] ?? null);
  }

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!file) return setMessage("Please choose a file");
    setLoading(true);
    setMessage(null);
    setProgress(0);
    setLastFailed(false);

    try {
      const fd = new FormData();
      fd.append("file", file);
      // Use XMLHttpRequest for progress
      const xhr = new XMLHttpRequest();
      xhr.open(
        "POST",
        `/api/convert?output_format=${encodeURIComponent(outputFormat)}`
      );
      xhr.responseType = "blob";
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          setProgress(Math.round((event.loaded / event.total) * 100));
        }
      };
      xhr.onload = () => {
        setLoading(false);
        setProgress(100);
        if (xhr.status === 200) {
          const url = window.URL.createObjectURL(xhr.response);
          setConvertedFiles((prev) => [
            { name: `converted.${outputFormat}`, url },
            ...prev,
          ]);
          setMessage("Conversion completed!");
          setLastFailed(false);
        } else {
          setMessage("Conversion failed: " + xhr.statusText);
          setLastFailed(true);
        }
      };
      xhr.onerror = () => {
        setLoading(false);
        setMessage("Network error during conversion");
        setLastFailed(true);
      };
      xhr.send(fd);
    } catch (err: unknown) {
      console.error(err);
      setLoading(false);
      setMessage("Error during conversion");
      setLastFailed(true);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center justify-center min-h-[60vh] gap-6"
      aria-label="Media conversion form"
    >
      <div
        className={cn(
          "w-full max-w-md flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 bg-white dark:bg-gray-900 transition-colors",
          file ? "border-primary" : "border-gray-300 dark:border-gray-700"
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        tabIndex={0}
        role="button"
        aria-label="Drag and drop file here"
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
          aria-label="File input"
        />
        <span className="text-lg font-medium mb-2">{label}</span>
        <span className="text-sm text-muted-foreground mb-2">
          Drag & drop or click to select a file
        </span>
        {file && (
          <span className="text-primary font-semibold">{file.name}</span>
        )}
      </div>

      <div className="w-full max-w-md">
        <label
          className="block text-sm font-medium mb-1"
          htmlFor="outputFormat"
        >
          Output format
        </label>
        <select
          id="outputFormat"
          value={outputFormat}
          onChange={(e) => setOutputFormat(e.target.value)}
          className="w-full p-2 rounded-md border"
        >
          {ALL_FORMATS.map((f) => (
            <option key={f} value={f}>
              {f.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <Button
        type="submit"
        disabled={loading || !file}
        className="w-full max-w-md"
      >
        {loading ? "Converting…" : "Convert"}
      </Button>

      {loading && (
        <div className="w-full max-w-md">
          <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-2 bg-primary rounded-full transition-all"
              style={{ width: `${progress}%` }}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              role="progressbar"
            />
          </div>
          <span className="text-xs text-muted-foreground mt-1 block text-center">
            Uploading: {progress}%
          </span>
        </div>
      )}

      {message && (
        <div className="text-sm text-muted-foreground text-center max-w-md">
          {message}
          {lastFailed && (
            <Button
              type="button"
              className="mt-2"
              onClick={() => handleSubmit()}
            >
              Retry
            </Button>
          )}
        </div>
      )}

      {convertedFiles.length > 0 && (
        <div className="w-full max-w-md mt-6">
          <h3 className="text-base font-semibold mb-2">Converted Files</h3>
          <ul className="space-y-2">
            {convertedFiles.map((f, i) => (
              <li
                key={i}
                className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded px-3 py-2"
              >
                <span className="truncate mr-2">{f.name}</span>
                <a
                  href={f.url}
                  download={f.name}
                  className="text-primary underline text-sm font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
