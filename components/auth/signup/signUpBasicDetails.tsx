


export function SignUpBasicDetails({ register, errors }: any) {
  return (
    <>
      <div>
        <label
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          id="fullname"
        >
          Full Name
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2H9.17A3.001 3.001 0 0112 14z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
          <input
          {...register('fullName')}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-150"
            id="fullname"
            placeholder="Sarah Jenkins"
            required={true}
            type="text"
          />
          
        </div>
          <p className="text-xs text-red-500 mt-1">{errors.fullName?.message}</p>
      </div>
    
{/* Email Field */}
      <div>
        <label
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          id="email"
        >
          Work Email Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
          <input
          {...register('email')}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-150"
            id="email"
            name="email"
            placeholder="sarah@company.com"
            required={true}
            type="email"
          />
          
        </div>
        <p className="text-xs text-red-500 mt-1">{errors.email?.message}</p>
      </div>
    </>
  );
}
