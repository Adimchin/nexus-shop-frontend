import { PackageSearch } from "lucide-react";
import { formatNumber } from "@/utils/format-number";
import { Star } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { getDashboardStatsService } from "@/services/nexushop/productServices";
import { cookies } from "next/headers";

const iconStyles: Record<string, string> = {
  default_gray: "bg-gray-100 text-gray-500",
  default_orange: "bg-orange-100 text-orange-500",
  default_blue: "bg-blue-100 text-blue-600",
  danger: "bg-red-100 text-red-500",
};

export async function DashboardCards() {
const jwtToken = (await cookies()).get('jwt')?.value;

  const {error, data} = await getDashboardStatsService(jwtToken);

  if(error){
    throw new Error(error.message)
  };

  const dashBoardCardData = [
  {
    label: "TOTAL PRODUCTS",
    value: formatNumber(data.total_products),
    Icon: PackageSearch,
    tagValue: 12,
    cardVariant: "default_blue",
    tagVariant: "trend",
  },
  {
    label: "FEATURED PRODUCTS",
    value: formatNumber(data.featured_products),
    Icon: Star,
    tagValue: "Steady",
    cardVariant: "default_gray",
    tagVariant: "steady",
  },
  {
    label: "CATEGORIES",
    value: formatNumber(data.total_categories),
    Icon: PackageSearch,
    tagValue: 12,
    cardVariant: "default_orange",
    tagVariant: "trend",
  },
  {
    label: "LOW STOCK",
    value: formatNumber(data.low_stock),
    Icon: PackageSearch,
    tagValue: "Needs Action",
    cardVariant: "danger",
    tagVariant: "danger",
  },
];

  return dashBoardCardData.map((dashBoardCard) => (
    <div
      key={dashBoardCard.label}
      className={`border rounded-xl py-5 px-4 space-y-5 ${dashBoardCard.cardVariant === "danger" ? "bg-red-50/80 border-2 border-red-100" : "border-[#6F778E]/20 bg-white "}`}
    >
      <div className="flex">
        <p
          className={` w-fit flex-1`}
        >
          <span className={`p-3 rounded-md inline-block ${iconStyles[dashBoardCard.cardVariant]}`}><dashBoardCard.Icon /></span>
          
        </p>
        <div
          className={`font-semibold text-sm self-start
            ${
              dashBoardCard.tagVariant === "neutral"
                ? "text-[#6F778E]/80"
                : dashBoardCard.tagVariant === "danger"
                  ? "text-red-500"
                  : ""
            }
            `}
        >
          {dashBoardCard.tagVariant === "trend" ? (
            <p className="flex items-center gap-2 text-sm text-blue-500 py-1 px-2 rounded-lg bg-blue-50">
              <TrendingUp size={15} />
              <span>+${dashBoardCard.tagValue}%</span>
            </p>
          ) : (
            dashBoardCard.tagValue
          )}
        </div>
      </div>

      <p className="text-[#6F778E]/80">{dashBoardCard.label}</p>

      <p
        className={`font-semibold ${dashBoardCard.cardVariant === "danger" ? "text-red-500" : "text-black/90"} text-2xl`}
      >
        {dashBoardCard.value}
      </p>
    </div>
  ));
}
