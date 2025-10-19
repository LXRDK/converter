"use client";
import React from "react";

import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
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

const conversionCard = {
  title: "Audio & Video Conversion",
  description:
    "Upload audio or video files and convert between common formats (mp3, wav, mp4, webm, avi).",
  route: "/convert",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-950 p-0 flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="max-w-4xl mx-auto py-10 px-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              lx-toolkit
            </h1>
            <p className="text-md text-muted-foreground mb-1">
              Fast, self-hosted tools for creators. Try the media converter
              below!
            </p>
          </div>

          <div className="flex justify-center -mt-2 mb-8">
            <Card className="max-w-lg w-full shadow-lg border-0">
              <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50">
                <CardHeader className="p-0">
                  <CardTitle className="text-lg">
                    {conversionCard.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                  <CardDescription className="text-sm">
                    {conversionCard.description}
                  </CardDescription>
                </CardContent>
              </div>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={conversionCard.route}>Go to Converter</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>
        <section className="max-w-4xl mx-auto pb-12 px-4">
          <h2 className="text-lg font-semibold mb-3">Quick example</h2>
          <pre className="block p-3 bg-white rounded-md overflow-auto text-sm">
            {`fetch('/api/convert?output_format=mp3', { method: 'POST', body: formData })`}
          </pre>
        </section>
      </main>
      <Footer />
    </div>
  );
}
