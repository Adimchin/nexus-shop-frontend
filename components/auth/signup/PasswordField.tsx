import { useState } from "react";

export function PasswordField({type, register, errors}: any){
   const [showPassword, setShowPassword] = useState(false);
  return(
    <div>
        <label
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          id="password"
        >
          {type === 'PASSWORD' ? 'Password' : 'Confirm Password'}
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
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
          <input
            className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-150"
            id="password"
            {...register(type === 'PASSWORD' ? 'password' : 'confirmPassword')}
            placeholder="••••••••••••"
            required={true}
            type={showPassword ? "text" : "password"}
          />
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400">
            <span className=" z-100" onClick={() => {
            setShowPassword(showPassword ? false : true);
            console.log(showPassword);

          }}>
            <svg 
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
             
            >
              <path
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            </span>
          </div>
        </div>
         <p className="text-xs text-red-500 mt-1">{errors[type === 'PASSWORD' ? 'password' : 'confirmPassword']?.message}</p>
      </div>
  )
}