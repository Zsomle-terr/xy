import p03_img from "../assets/path/03.JPG"
import BackButton from "./BackButton"

export default function p03({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p03_img}
                alt="p03"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button03B"
                onClick={() => 
                    {
                        //console.log("yes")
                        setCurrentScene("p04B")
                    }}
            />
            <button
                type="button"
                className="path-button03A"
                onClick={() => 
                    {
                        //console.log("no")
                        setCurrentScene("p04A")
                    }}
            />
            <BackButton back="p02" setCurrentScene={setCurrentScene}/>
        </div>
    )
}