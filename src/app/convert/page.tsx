import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ConversionPage from "@/components/convert-form/ConversionPage";

export default function ConvertPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-950">
      <Header functionName="Media Converter" />
      <main className="flex-1 flex flex-col items-center justify-center py-8 px-4">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Convert" }]}
        />
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Audio & Video Conversion
        </h1>
        <p className="text-muted-foreground mb-6 text-center max-w-xl">
          Upload any audio or video file and select the desired output format.
          The UI will handle conversion to audio or video formats accordingly.
        </p>
        <ConversionPage label="Upload audio or video file" />
      </main>
      <Footer />
    </div>
  );
}
