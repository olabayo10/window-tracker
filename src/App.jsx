import React from "react"
import Win from "./Win"
export default function App () {

    const [show, setShow] = React.useState(true) 

    function toggle () {
        setShow(prevShow => !prevShow)
    }




    return (
        <div className="container">
            <button onClick={toggle}>
                Toggle WindowTracker
            </button>
            {show && <Win />}
        </div>
    )
}