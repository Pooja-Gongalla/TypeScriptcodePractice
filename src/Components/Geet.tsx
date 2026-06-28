import React from "react"
type geetProp =
    {
        name: number;
        isLoggedIn: boolean;
    }
const Geet = (props: geetProp) => {


    return (
        <div>
            {
                props.isLoggedIn ?
                    "Hello TypeScript {props.name} here to learn something new" : "Welcome to boolam"
            }
        </div>
    )
}
export default Geet;