import p10A_img from "../assets/path/10A.JPG"
import BackButton from "./BackButton"

export default function p10A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p10A_img}
                alt="p10A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button10A"
                onClick={() => 
                    {
                        setCurrentScene("p11A")
                    }}
            />
            <BackButton back="p09A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}