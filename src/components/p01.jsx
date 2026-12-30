import p01_img from "../assets/path/01.JPG"

export default function p01({setCurrentScene})
{
    return(
        <div className="background-cont">
            <img
                src={p01_img}
                alt="p01"
                className="fullScrene_no_anim"
            />
            <button
                type="button"
                className="path-button01"
                onClick={() => 
                    {
                        setCurrentScene("p02")
                    }}
            />
        </div>
    )
}