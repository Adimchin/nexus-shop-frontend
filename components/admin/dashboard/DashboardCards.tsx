import { PackageSearch } from "lucide-react"

export function DashboardCards() {

    const dashBoardCardData = [
    {
      label: 'TOTAL PRODUCTS',
      value: 12435,
      Icon: PackageSearch,
      tag: 'Steady'
    }
  ]

  return(
    dashBoardCardData.map((dashBoardCard) => ( <div key={dashBoardCard.label} className="border border-[#6F778E]/20 rounded-xl bg-white py-5 px-4 flex">
          <div className="space-y-4 grow">
            <div>
            <p className="p-3 bg-blue-100 text-blue-600 rounded-md w-fit">
              <dashBoardCard.Icon />
            </p>
            </div>
            <p className="text-[#6F778E]/80">{dashBoardCard.label}</p>
            <p className="font-semibold text-black/90 text-2xl">{dashBoardCard.value}</p>
          </div>
          <div className="text-[#6F778E]/80">{dashBoardCard.tag}</div>
        </div>))
  )
}