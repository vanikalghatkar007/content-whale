export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-100">
      <div className="container container-max mx-auto py-10 text-sm text-ink-light">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Content Solutions</p>
          <nav className="flex items-center gap-6">
            <a className="hover:text-ink" href="#">Privacy</a>
            <a className="hover:text-ink" href="#">Terms</a>
            <a className="hover:text-ink" href="#">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
