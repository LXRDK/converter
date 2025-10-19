export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-900 text-center py-4 mt-12 text-sm text-muted-foreground">
      &copy; {new Date().getFullYear()} Media Converter. All rights reserved.
    </footer>
  );
}
