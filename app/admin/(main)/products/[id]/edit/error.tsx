'use client'

export default function Error({error}: {error: Error}){
  return(
     <div className="flex h-screen items-center justify-center sm:ml-52.5 sm:pl-10">
      <div>
        <h2 className="text-xl font-semibold">
        Something went wrong
      </h2>

      <p className="text-sm text-gray-500">
        {error.message}
      </p>
      </div>
      
    </div>
  )
}