import React from 'react'

function Card({ children }) {
    return (
        <div className=' p-8 m-10 shadow-xl mb-2  rounded-2xl'>
            {children}
        </div>
    )
}

export default Card
