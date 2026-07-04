import { PackageSearch } from "lucide-react";
import { formatNumber } from "@/utils/format-number";
import { Star } from "lucide-react";
import {TrendingUp} from "lucide-react";

 const dashBoardCardData = [
  {
    label: "TOTAL PRODUCTS",
    value: formatNumber(12435),
    Icon: PackageSearch,
    tag: null,
    trend: 12,
    cardVariant: "default_blue",
    tagVariant: "trend",
  },
  {
    label: "FEATURED PRODUCTS",
    value: formatNumber(350),
    Icon: Star,
    tag:  "Steady",
    trend: null,
    cardVariant: "default_gray",
    tagVariant: "steady",
  },
  {
    label: "CATEGORIES",
    value: formatNumber(12),
    Icon: PackageSearch,
    tag: null,
    trend: 12,
    cardVariant: "default_orange",
    tagVariant: "trend",
  },
  {
    label: "LOW STOCK",
    value: formatNumber(15),
    Icon: PackageSearch,
    tag: "Needs Action",
    trend: null,
    cardVariant: "danger",
    tagVariant: "danger",
  },
  ];

  const iconStyles: Record<string , string> = {
    'default_gray': 'bg-gray-100 text-gray-500',
    'default_orange': 'bg-orange-100 text-orange-500',
    'default_blue': 'bg-blue-100 text-blue-600',
    'danger': 'bg-red-100 text-red-500'
  }

export function DashboardCards() {

  return dashBoardCardData.map((dashBoardCard) => (
    <div
      key={dashBoardCard.label}
      className={`border rounded-xl py-5 px-4 flex ${dashBoardCard.cardVariant === "danger" ? "bg-red-50/80 border-2 border-red-100": "border-[#6F778E]/20 bg-white "}`}
    >
      <div className="space-y-4 grow">
        <div>
          <p className={`p-3 rounded-md w-fit ${iconStyles[dashBoardCard.cardVariant]}`}>
            <dashBoardCard.Icon />
          </p>
        </div>
        <p className="text-[#6F778E]/80">{dashBoardCard.label}</p>
        <p
          className={`font-semibold ${dashBoardCard.cardVariant === "danger" ? "text-red-500" : "text-black/90"} text-2xl`}
        >
          {dashBoardCard.value}
        </p>
      </div>
      <div
        className={`font-semibold text-sm self-start
            ${
              dashBoardCard.tagVariant === "neutral"
                ? "text-[#6F778E]/80"
                : dashBoardCard.tagVariant === "danger"
                  ? "text-red-500"
                  : dashBoardCard.tagVariant === "trend"
                  ? ""
                  : ""
            }
            `}
      >
        {dashBoardCard.tagVariant === "trend" ? (
          <p className="flex items-center gap-2 text-sm text-blue-500 py-1 px-2 rounded-lg bg-blue-50">
            <TrendingUp size={15} />
            <span>+${dashBoardCard.trend}%</span>
          </p>
        ) : dashBoardCard.tag}
      </div>
    </div>
  ));
}
