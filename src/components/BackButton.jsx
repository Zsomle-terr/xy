export default function BackButton({back}, {setCurrentScene})
{
    return(
        <div className="back_button-cont">
            <button
                className="back_button-button"
                type="button"
                onClick={() => {setCurrentScene(back)}}
            > 
            </button>
        </div>
    )
}