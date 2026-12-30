import p04B_img from "../assets/path/04B.JPG"
import BackButton from "./BackButton"
import reaper from "../assets/grimtest.png"

export default function p04B({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p04B_img}
                alt="p04B"
                className="fullScrene_no_anim"
            />
            <img
                src={reaper}
                alt="reaper"
                className="grimm"
            />
            <BackButton back="p03" setCurrentScene={setCurrentScene}/>
        </div>
    )
}