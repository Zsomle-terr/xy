import p02_img from "../assets/path/02.JPG"
import BackButton from "./BackButton"

export default function p02({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p02_img}
                alt="p02"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button02"
                onClick={() => 
                    {
                        setCurrentScene("p03")
                    }}
            />
            <BackButton back="p01" setCurrentScene={setCurrentScene}/>
        </div>
    )
}