import rotScreneImg from "../assets/rotatescreen.png"
import credits from "../assets/credits.png"

function goFull()
{
    const elem = document.documentElement;
    if (elem.requestFullscreen) 
        elem.requestFullscreen();
    else if (elem.webkitRequestFullscreen)  /* Safari */
        elem.webkitRequestFullscreen();
    else if (elem.msRequestFullscreen) /* IE11 */
        elem.msRequestFullscreen();
}

export default function StartMenu({setCurrentScene})
{
    let details = navigator.userAgent;
    let regexp = /android|iphone|kindle|ipad/i;
    let isMobileDevice = regexp.test(details);

    return(
        <div className="background-cont">
            <img
                className={ isMobileDevice ? "fullScrene" : "hidden"}
                src={rotScreneImg}
                alt="kys"
                onAnimationEnd={(event) => 
                    {
                        event.currentTarget.classList.add("hidden");
                        document.getElementById("menu").classList.remove("hidden")
                        document.getElementById("menu").classList.add("menu")
                    }}
            />
            <img
                id="credits"
                className="hidden"
                src={credits}
                alt="kys2"
                onAnimationEnd={(event) => 
                    {
                        event.currentTarget.classList.add("hidden");
                        document.getElementById("menu").classList.remove("hidden")
                        document.getElementById("menu").classList.add("menu")
                    }}
            >
            
            </img>
            <div 
                id="menu"
                className={ isMobileDevice ? "hidden" : "menu"}
            >
                <button
                    className="menuButton"
                    onClick={() => 
                        {
                            goFull();
                        }}
                >
                    <h1>
                        Start
                    </h1>
                </button>
                <button
                    className="menuButton"
                    onClick={() => 
                        {
                            goFull();
                            
                            document.getElementById("credits").classList.remove("hidden");
                            document.getElementById("credits").classList.add("fullScrene");
                            document.getElementById("menu").classList.remove("menu")
                            document.getElementById("menu").classList.add("hidden");
                        }}
                >
                    <h1>
                        Credits
                    </h1>
                </button>
            </div>
        </div>
    )
}