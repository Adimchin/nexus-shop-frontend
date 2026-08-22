'use client'
import type { Dispatch, SetStateAction } from "react";

type ErrorDisplayProp = {
  message: string,
  setError: Dispatch<SetStateAction<string | null | undefined>>
}

export function ErrorDisplay({message , setError}: ErrorDisplayProp){

  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
  <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
    <h2 className="text-lg font-semibold text-red-600">Info</h2>

    <p className="mt-2 text-sm text-slate-600">
      {message}
    </p>

    <button
      className="mt-5 rounded-md bg-slate-900 px-4 py-2 text-sm text-white"
      onClick={() => {setError(null)}}
    >
      Close
    </button>
  </div>
</div>
  )
}