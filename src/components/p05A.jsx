import p05A_img from "../assets/path/02.JPG"
import BackButton from "./BackButton"

export default function p05A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p05A_img}
                alt="p05A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button05A"
                onClick={() => 
                    {
                        setCurrentScene("p06A")
                    }}
            />
            <BackButton back="p04A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}