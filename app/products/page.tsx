import SectionHeader from "@/components/common/section-header";
import { Package2 } from "lucide-react";

export default  function BunchOfProduct(){
    return(
        <div className="">
            <SectionHeader 
            title="Bunch Bunch Of Product"
            description="Here lies a bunch of products "
            icon={Package2}/>
        </div>
    )
}