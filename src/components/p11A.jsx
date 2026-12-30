import p11A_img from "../assets/path/11A.JPG"
import BackButton from "./BackButton"

export default function p11A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p11A_img}
                alt="p11A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button11A"
                onClick={() => 
                    {
                        setCurrentScene("p12A")
                    }}
            />
            <BackButton back="p10A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}