import React from "react"
export default function Win() {


    const [windowWidth, setWindowWidth] = React.useState(window.innerWidth)
    

    React.useEffect(() => {
        function watchWidth () {
            console.log("setting up")
            setWindowWidth(window.innerWidth)
        }

        window.addEventListener("resize", watchWidth)

        return function() {
            console.log("cleaning up")
                window.removeEventListener("resize", watchWidth)
            }
    }, [])



    return (
        <div>
            <h1>Window width: {windowWidth}</h1>
        </div>
    )
}