function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-9 mt-10">
      <div className="max-w-7xl mx-auto px-4 space-y-4 text-center text-sm sm:text-base">
        <p className="text-gray-400">
          Want to get in touch? Reach out to{" "}
          <a
            href="mailto:contact@startuporflop.com"
            className="text-white hover:underline break-words"
          >
            contact@startuporflop.com
          </a>
        </p>
        <p className="text-gray-400">
          Made with ❤️ by{" "}
          <a
            href="https://x.com/Henri1238524"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline"
          >
            Henri
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

