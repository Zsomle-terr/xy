import p06A_img from "../assets/path/06A.JPG"
import BackButton from "./BackButton"

export default function p06A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p06A_img}
                alt="p06A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button06A"
                onClick={() => 
                    {
                        setCurrentScene("p07A")
                    }}
            />
            <BackButton back="p05A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}