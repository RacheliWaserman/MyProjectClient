import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"

const Details = () => {
   const params = useParams()
   const recipy = useSelector((state) => state.recipies.recipies)
   const myId = parseInt(params.id)

    return(
    <>
        <h1>Details</h1>
        {recipy.map(r => {
            if(r.id === myId)
                return(
            <div className="detail">
                <h2 className="name">{r.name}</h2>
                <img src={"/images/recipies/" + r.img }/>
                <h4>שם יוצר מתכון:  {r.author}</h4>
                <div>תיאור: {r.desc}</div>
                <div>קטגוריה: {r.category}</div>
                <div>רמת קושי: {r.level}</div>
                <div>הוראות הכנה: {r.instructions}</div>
                
            </div>
            )
        })}
    </>
    )
}
export default Details
