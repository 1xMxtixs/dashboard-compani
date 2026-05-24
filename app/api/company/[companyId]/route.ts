import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"
import { toast } from "sonner"

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  try {
    const {userId} = await auth()
    const {companyId} = await params
    const values = await req.json()

    if (!userId) {
        return new NextResponse("Unauthorized", { status: 401 })
    }

    const company = await db.company.update({
        where: {
            id: companyId,
            userId
        },
        data: {
            ...values,
        },
    });

    return NextResponse.json(company)
  } catch (error) {
    console.log("[COMAPNY ID]", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ companyId: string }> }
) {
  try {
    const {userId} = await auth()
    const {companyId} = await params

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const deletedCompany = await db.company.delete({
      where: {
        id: companyId,
      },
    });
    
    return NextResponse.json(deletedCompany)
  } catch (error) {
    console.log("[DELETE COMPANY ID]", error)
    return new NextResponse("Internal Error", {status: 500})
  }
}
