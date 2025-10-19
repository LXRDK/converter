export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-900 text-center py-2 mt-8 text-sm text-muted-foreground">
      &copy; {new Date().getFullYear()} lx-toolkit. All rights reserved.
    </footer>
  );
}
