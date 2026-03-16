import React, { useEffect, useState } from "react";

const names = [
    "Rahul from Mumbai just joined",
    "Amit from Delhi just purchased",
    "Ravi from Bangalore joined",
];

const LivePopup = () => {

    const [msg, setMsg] = useState("");

    useEffect(() => {

        setInterval(() => {

            const random = names[Math.floor(Math.random() * names.length)];
            setMsg(random);

        }, 7000)

    }, [])

    return (

        <div className="live-popup">
            🔥 {msg}
        </div>

    )

}

export default LivePopup