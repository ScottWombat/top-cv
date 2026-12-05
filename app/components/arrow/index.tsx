import './arrow.css'

export const LeftArrow = ({page}) => {
    return (
        <div className="left-container">
            <div className="arrow1 arrow1-one">
            </div>
            <div className="arrow1 arrow1-two">
            </div>
            
            <div className="arrow1-lbl">Previous Step {page}</div>
        </div>
    )
}

export const RightArrow = ({page}) => {
    return (
       <div className="right-container">
            <div className="arrow2-lbl">Next Step {page}</div>
            <div className="arrow2-wrapper">
            <div className="arrow2 arrow2-one">
            </div>
            <div className="arrow2 arrow2-two">
            </div>
            </div>
        </div>
    )
}
