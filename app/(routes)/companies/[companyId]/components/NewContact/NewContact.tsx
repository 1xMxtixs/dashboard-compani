"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FormContact } from "./FormContact"

export function NewContact() {
  const [open, setopen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setopen}>
      <DialogTrigger asChild>
        <Button>Add new contact</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-156.25">
        <DialogHeader>
            <DialogTitle>Add new Contact</DialogTitle>
            <DialogDescription>
                Create your contacts to manage them later.
            </DialogDescription>
        </DialogHeader>
        <FormContact setOpen={setopen}/>
      </DialogContent>
    </Dialog>
  )
}
