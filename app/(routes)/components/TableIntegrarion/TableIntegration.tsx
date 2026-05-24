import { DataTable } from "@/components/ui/DataTable"
import { TableIntegrationProps } from "./TableIntegration.type"
import { columns } from "./Columns"

const data: TableIntegrationProps[] = [
    {
        app: "Stripe",
        icon: "/images/stripe.png",
        type: "Finance",
        rate: 60,
        profit: 450
    },
    {
        app: "Zapier",
        icon: "/images/zapier.png",
        type:"CRM",
        rate:20,
        profit:123.5
    },
    {
        app:"Shopify",
        icon:"/images/shopify.png",
        type:"Marketplace",
        rate:80,
        profit:879.89
    }
]


export default function TableIntegration() {
  return (
    <DataTable columns={columns} data={data} filterKey="app" />
  )
}
