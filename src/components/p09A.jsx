import p09A_img from "../assets/path/09A.JPG"
import BackButton from "./BackButton"

export default function p09A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p09A_img}
                alt="p09A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button09A"
                onClick={() => 
                    {
                        setCurrentScene("p10A")
                    }}
            />
            <BackButton back="p08A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}