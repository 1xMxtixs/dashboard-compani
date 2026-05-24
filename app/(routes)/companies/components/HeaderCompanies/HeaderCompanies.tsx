"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { CirclePlus } from "lucide-react"
import { useState } from "react"
import { FormCreateCustomer } from "../FormCreateCustomer"

export function HeaderCompanies() {
    const [openModalCreate, setopenModalCreate] = useState(false)


    return (
        <div className="flex justify-between items-center">
            <h2 className="text-2xl">List of comapnies</h2>

            <Dialog open={openModalCreate} onOpenChange={setopenModalCreate} >
                <DialogTrigger asChild>
                    <Button>Create Company</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-156.25">
                    <DialogHeader>
                        <DialogTitle>Create Customer </DialogTitle>
                        <DialogDescription>Create and configure your customer</DialogDescription>
                    </DialogHeader>

                    <FormCreateCustomer setOpenModalCreate={setopenModalCreate} />
                </DialogContent>
            </Dialog>
        </div>
    )
}
