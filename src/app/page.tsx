"use client";
import React from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const conversionTypes = [
  {
    type: "Audio",
    description: "Convert audio files (mp3, wav, etc.)",
    route: "/audio",
  },
  {
    type: "Video",
    description: "Convert video files (mp4, mkv, etc.)",
    route: "/video",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-950 p-0">
      <section className="max-w-3xl mx-auto py-16 px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent mb-4">
            Media Converter Service
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Convert your audio and video files instantly. Powered by a
            self-hosted backend API.
          </p>
          <p className="text-sm text-muted-foreground">
            Select a conversion type below to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {conversionTypes.map((item) => (
            <Card key={item.type}>
              <CardHeader>
                <CardTitle>{item.type} Conversion</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild>
                  <Link href={item.route}>Go to {item.type} Converter</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto pb-16 px-4">
        <h2 className="text-xl font-semibold mb-4">Example API Call from UI</h2>
        <p className="mb-2">
          Here&apos;s how the UI will call the conversion API (e.g., in a form
          submit handler):
        </p>
        <pre className="block p-4 bg-gray-100 rounded-md overflow-auto">
          {`async function handleConvert(file: File, outputFormat: string) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch('http://localhost:3002/convert_media?output_format=' + outputFormat, {
    method: 'POST',
    body: formData,
  })

  if (response.ok) {
    const blob = await response.blob()
    // Handle downloaded converted file, e.g., save or display
  } else {
    console.error('Conversion failed')
  }
}`}
        </pre>
      </section>
    </main>
  );
}
