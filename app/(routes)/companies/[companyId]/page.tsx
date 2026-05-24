import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { Header } from "./components/Header/Header"
import { CompanyInformation } from "./components/CompanyInformation"
import { FooterCompany } from "./components/FooterCompany"

export default async function ComanyIdPage({
  params,
}: {
  params: Promise<{ companyId: string }>
}) {
  const { userId } = await auth()

  if (!userId) {
    return redirect("/")
  }

  const { companyId } = await params

  const company = await db.company.findFirst({
    where: {
      id: companyId,
      userId,
    },
  })

  if (!company) {
    return redirect("/")
  }

  return (
    <div>

        <Header />
        <CompanyInformation company={company}/>
        <FooterCompany companyId={company.id} />
    </div>
  )
}
