type personProps = {
    name: {
        first: string,
        last: string,
    }

}
const Person = (props: personProps) => {

    return (
        <div>
            <h1>the first Name is {props.name.first} the last name is {props.name.last}</h1>

        </div>
    )
}
export default Person;