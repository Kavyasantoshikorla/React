import { useState,useEffect} from "react";
function CardsFilter()
{
    const [CompleteData,setCompleteDate] = useState([
         {
            "roll" : "23P31A0531"
         },
         {
            "roll" : "23P31A0530"
         },
         {
            "roll" : "23P31A0517"
         },
         {
            "roll" : "23P31A0534"
         },
         {
            "roll" : "23P31A0520"
         },
         {
            "roll" : "23P31A0527"
         },
    ])
    const [QueryResult,setQueryResult] = useState([
    ])
    
    const [Search, SetSearch] = useState("")
    
    useEffect(() => {
        if(Search != "") {
            const res = CompleteData.filter((s) => s.roll.includes(Search));
            setQueryResult(res);
        }
        else {
            setQueryResult(CompleteData);
        }
    },[Search, CompleteData])

    return(
        <>
        <input onChange={(event)=>SetSearch(event.target.value)} type="text" placeholder="Search a card ..."/>
        <div className="parent">
          {QueryResult.map((ele) => {
              return(
                <div className="child">
                    {ele.roll}
                </div>
              )
          })}
          </div>
        </>
    )
}
export default CardsFilter