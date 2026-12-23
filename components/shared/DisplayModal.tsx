'use client'
import type { Dispatch, SetStateAction } from "react";


type Status = string | null | undefined;

type DisplayModalProp = {
  message: Status,
  setStatus: Dispatch<SetStateAction<Status>>
}
export function DisplayModal({message: message, setStatus}: DisplayModalProp){

  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 z-1000">
  <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
    <h2 className="text-lg font-semibold text-red-600">Info</h2>

    <p className="mt-2 text-sm text-slate-600">
      {message}
    </p>

    <button
      className="mt-5 rounded-md bg-slate-900 px-4 py-2 text-sm text-white"
      onClick={() => {setStatus(null)}}
    >
      Close
    </button>
  </div>
</div>
  )
}