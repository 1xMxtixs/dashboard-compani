import Image from "next/image"
import { CompanyInformationProps } from "./CompanyInformation.types"
import { User } from "lucide-react"
import { CompanyForm } from "../CompanyForm"
import { NewContact } from "../NewContact"
import { ListContacts } from "../ListContacts"

export function CompanyInformation(props: CompanyInformationProps) {
  const { company } = props

  return (
    <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-2 lg:gap-x-10">
      <div className="rounded-lg bg-background p-4 shadow-md hover:shadow-lg">
        <div>
          <Image
            src={company.profileImage}
            alt="Company Image"
            width={50}
            height={50}
            className="mb-3 rounded-lg"
          />
          <CompanyForm company={company}/>
        </div>
      </div>
      <div className="h-min rounded-lg bg-background p-4 shadow-md hover:shadow-lg">
        <div className="flex items-center justify-between gap-x-2">
          <div className="flex items-center gap-x-2">
            <User className="h-5 w-5" />
            Contacts
          </div>
          <div>
            <NewContact />
          </div>
        </div>
        <ListContacts company={company}/>
      </div>
    </div>
  )
}
