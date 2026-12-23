export function TermsAndAgreement({ setCheckedTerms }: { setCheckedTerms: (checked: boolean) => void }) {
  return (
    <>
      {/* Terms Agreement Checkbox */}
      <div className="pt-1">
        <label className="relative flex items-start gap-3 cursor-pointer select-none">
          <div className="flex items-center h-5">
            <input
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0 transition-colors cursor-pointer"
              id="terms"
              required={true}
              type="checkbox"
              onChange={(e) => setCheckedTerms(e.target.checked)}
            />
          </div>
          <div className="text-xs text-slate-600 leading-normal">
            I agree to the
            <a
              className="font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
              href="#"
            >
              Terms of Service
            </a>
            and
            <a
              className="font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
              href="#"
            >
              Privacy Policy
            </a>
            .
          </div>
        </label>
      </div>{" "}
    </>
  );
}
