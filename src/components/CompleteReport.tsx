import type { ComprehensiveReport } from "../types/types"
import { useRef } from "react";
import Identification from "./Identification"
import StructuralAnalysis from "./Analysis"
import Diagnosis from "./Diagnosis"
import Treatment from "./Treatment"
import Download from "./Download"
type Report = {
    report: ComprehensiveReport,
    url:string
}




export default function CompleteReport({report,url}:Report){
    const reportRef = useRef<HTMLDivElement>(null);
    return(
        <div ref={reportRef} className="report-container">  

        <Identification report={report} url={url}/>
        <StructuralAnalysis report={report}/>
        <Diagnosis report={report}/>
        <Treatment report={report}/>
        <Download reportRef={reportRef}/>

        </div>
    )
}