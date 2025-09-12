"use client"

import { useState } from "react"

export default function Boutton() {
    const [ increas, setIncreas ] = useState(0)
    function showIncreas() {
         setIncreas(increas + 1)
         alert(`Boutton clické ${increas} fois`)
         console.log("composant client");
         

    }
    return<>
    <button onClick={showIncreas}>
        Clické {increas < 1 ? "" : `${increas} fois`}
    </button>
    </>
}