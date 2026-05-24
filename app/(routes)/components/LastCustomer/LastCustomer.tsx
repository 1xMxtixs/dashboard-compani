import Customicon from "@/components/CustomIcon/CustomIcon";
import { Building } from "lucide-react";
import { CustomersTable } from "../CustomersTable";

export function LastCustomer() {
  return (
    <div className="shadow-sm bg-background rounded-lg p-5">
        <div className=" flex gap-x-2 items-center">
            <Customicon icon={Building}/>
            <p className="text-xl">Last customers</p>
        </div>
        <div>
          <CustomersTable />
        </div>

    </div>
  )
}
