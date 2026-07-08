import { useState } from "react"


function Input() {

    const [name, setName] = useState("")
    const [surname, setSurname] = useState("");

    return (
        <>
            <input type="text" name="name" onChange={(e) => setName(e.target.value)} />
            <input type="text" name="surname" onChange={(e) => setSurname(e.target.value)} />
            <p> {name + " " + surname} </p>
        </>
    )
}


export default Input