import Customicon from "@/components/CustomIcon/CustomIcon"
import { List } from "lucide-react"
import TableIntegration from "../TableIntegrarion/TableIntegration"

export default function ListIntegration() {
  return (
    <div className="shadow-sm bg-background rounded-lg p-5 flex-1">
        <div className="flex gap-x-2 items-center">
            <Customicon icon={List} />
            <p className="text-xl"> List Integration</p>
        </div>
        <TableIntegration />
    </div>
  )
}
