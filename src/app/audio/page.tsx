import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ConversionPage from "@/components/convert-form/ConversionPage";

export default function AudioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-950">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center py-8 px-4">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Audio Conversion" }]}
        />
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Audio & Video Converter
        </h1>
        <p className="text-muted-foreground mb-6 text-center max-w-xl">
          Convert audio and video files to a variety of formats. Supported
          formats: MP3, WAV, AAC, MP4, WEBM, AVI.
          <br />
          Upload your file below and select the desired output format.
          Conversion is processed securely via our backend API.
        </p>
        <ConversionPage label="Upload audio or video file" />
        <div className="mt-8 text-sm text-muted-foreground text-center max-w-xl">
          <strong>How it works:</strong> Your file is uploaded and converted
          server-side. No files are stored after conversion. For best results,
          use common formats and keep file sizes reasonable.
        </div>
      </main>
      <Footer />
    </div>
  );
}
