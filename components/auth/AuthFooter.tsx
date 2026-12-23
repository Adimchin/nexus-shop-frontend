export function AuthFooter() {
  return (
    <footer className="w-full py-6 px-4 text-center text-slate-500 text-xs">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
        <p>© 2025 Inventory Pro Inc. All rights reserved.</p>
        <span className="hidden sm:inline opacity-40">•</span>
        <div className="flex items-center gap-4">
          <a className="hover:text-slate-800 transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-slate-800 transition-colors" href="#">
            Terms of Service
          </a>
          <a className="hover:text-slate-800 transition-colors" href="#">
            Help Center
          </a>
        </div>
      </div>
    </footer>
  );
}
