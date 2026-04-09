import React from 'react'
import '../Style/Slide.css'
const Slide = ({prev,next,pageData, currentPage}) => {
    return (
        <div className='slide'>
            <button className='prev-btn slide-btn'onClick={prev}>Prev</button>
            <p className='slide-text'>{currentPage} of {pageData}</p>
            <button className='next-btn slide-btn' onClick={next}>Next</button>
        </div>
    )
}

export default Slide
