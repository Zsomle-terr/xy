import p12A_img from "../assets/path/12A.JPG"
import BackButton from "./BackButton"

export default function p12A({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p12A_img}
                alt="p12A"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button12A"
                onClick={() => 
                    {
                        setCurrentScene("p13A")
                    }}
            />
            <BackButton back="p11A" setCurrentScene={setCurrentScene}/>
        </div>
    )
}