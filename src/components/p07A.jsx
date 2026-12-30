import p07A_img from "../assets/path/07A.JPG"
import BackButton from "./BackButton"

export default function p07A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p07A_img}
                alt="p07A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button07A"
                onClick={() => 
                    {
                        setCurrentScene("p08A")
                    }}
            />
            <BackButton back="p06A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}