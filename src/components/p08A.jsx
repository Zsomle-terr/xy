import p08A_img from "../assets/path/08A.JPG"
import BackButton from "./BackButton"

export default function p08A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p08A_img}
                alt="p08A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button08A"
                onClick={() => 
                    {
                        setCurrentScene("p09A")
                    }}
            />
            <BackButton back="p07A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}