export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 mt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-sm text-gray-500">
        © {new Date().getFullYear()} Olitas Santa Teresa. All rights reserved.
      </div>
    </footer>
  );
}


