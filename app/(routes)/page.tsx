import { Button } from "@/components/ui/button"
import { UserButton } from "@clerk/nextjs"
import CardSummary from "./components/CardSummary/CardSummary"
import { BookOpenCheck, UserRound, Waypoints } from "lucide-react"
import { Average } from "next/font/google"
import { LastCustomer } from "./components/LastCustomer/LastCustomer"
import Salesdistributor from "./components/Salesdistributors/Salesdistributor"
import TotalSuscribers from "./components/TotalSuscribers/TotalSuscribers"
import ListIntegration from "./components/ListIntegration/ListIntegration"

export const dataCardSummary = [
  {
    icon: UserRound,
    total: "12.45",
    average: 15,
    title: "Companies created",
    tooltipText: "See all of the companies created",
  },
  {
    icon: Waypoints,
    total: "86.5%",
    average: 80,
    title: "Total Revenue",
    tooltipText: "See all of the summary",
  },
  {
    icon: BookOpenCheck,
    total: "363,85",
    average: 30,
    title: "Bounce Rate",
    tooltipText: "See all the bounce rate",
  }
]

export default function Page() {
  return (
    <div>
      <h2 className="mb-4 text-2xl">Dashboard</h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-20">
        {dataCardSummary.map(({icon, total, average, title, tooltipText}) => (
          <CardSummary
          key={title}
          icon={icon}
          total={total}
          average={average}
          title={title}
          tooltipText={tooltipText}
        />
        ))}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 md:gap-x-10 mt-12">
        <LastCustomer />
        <Salesdistributor />
      </div>

      <div className="flex-col md:gap-x-10 xl:flex xl:flex-row gap-y-4 md:gap-y-0 mt-12 md:mb-10 justify-center">
        <TotalSuscribers />
        <ListIntegration />
      </div>
    </div>
  )
}
