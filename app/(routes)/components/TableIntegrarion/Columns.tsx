"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TableIntegrationProps } from "./TableIntegration.type"
import Image from "next/image"
import { Progress } from "@/components/ui/progress"
import { format } from "node:path"
import { formatPrice } from "@/lib/formatPrice"


export const columns: ColumnDef<TableIntegrationProps>[] = [
  {
    accessorKey: "icon",
    header: "LOGO",
    cell: ({ row }) => (
      <div className="capitalize">
        <Image src={row.getValue("icon")} alt="Logo" width={20} height={20} />
      </div>
      )
    },
{
    accessorKey: "app",
    header: "APPLICATION",
    cell: ({ row }) => (
      <div className="capitalize">
        {row.getValue("app")}
      </div>
    )
  },
  {
    accessorKey: "type",
    header: () => <div>TYPE</div>,
    cell: ({ row }) => (
      <div className="capitalize">
        {row.getValue("type")}
      </div>
    )
  },
  {
    accessorKey: "rate",
    header: () => <div className="text-right">RATE</div>,
    cell: ({ row }) => (
      <div className="text-right font-medium flex gap-1 items-center">
        <Progress value={row.getValue("rate")} className="h-2" />
      </div>
    )
  },
  {
    accessorKey: "profit",
    header: ({ column }) => ( 
      <Button 
        variant="ghost"
        className="float-end px-0"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        PROFIT
        <ChevronUp className="ml-2 h-4 w-4" /> 
      </Button>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("profit"))
      return ( // Este sí lo tenías bien
        <div className="text-right font-medium">{formatPrice(amount)}</div>
      )
    }
  },
]