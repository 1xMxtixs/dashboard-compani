"use client"

import { DataTable } from "../../../../components/ui/DataTable"
import { columns, Customer } from "./Columns"

const data: Customer[] = [
  {
    id: "1",
    name: "Matias",
    email: "matias@example.com",
    status: "active",
    amount: 150.00,
  },
  {
    id: "2",
    name: "Keilly",
    email: "keilly@example.com",
    status: "completed",
    amount: 250.50,
  },
]


export function CustomersTable() {
  return (
    <div className="w-full">
      <DataTable columns={columns} data={data} filterKey="name" />
    </div>
  )
}
