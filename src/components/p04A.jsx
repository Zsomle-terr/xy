import p04A_img from "../assets/path/04A.JPG"
import BackButton from "./BackButton"

export default function p02({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p04A_img}
                alt="p04A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button04A"
                onClick={() => 
                    {
                        setCurrentScene("p05A")
                    }}
            />
            <BackButton back="p03" setCurrentScene={setCurrentScene}/>
        </div>
    )
}