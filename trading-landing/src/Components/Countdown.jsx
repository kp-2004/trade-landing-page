import React, { useEffect, useState } from 'react'

const Countdown = () => {
    const [time, setTime] = useState(1800);

    useEffect(() => {

        const interval = setInterval(() => {
            setTime(t => t - 1);
        }, 1000);

        return () => clearInterval(interval)

    }, [])

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return (
        <section className="timer">

            <h2>⚡ Limited Time Access Ends In</h2>

            <div className="clock">
                {minutes}:{seconds < 10 ? "0" + seconds : seconds}
            </div>

            <button className="cta-btn">
                Join Premium Trading Channel
            </button>

        </section>
    )
}

export default Countdown