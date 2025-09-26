import React from 'react'
import { data, useLoaderData } from 'react-router'

function Productspage() {
    const { products } = useLoaderData();
    return (
        <div className=' flex justify-between items-center'>
            <h1>Products</h1>
            <img className=' rounded-3xl' src="https://picsum.photos/seed/picsum/536/354" alt="image" />
            <ul>
                {products.map((data) => (
                    <li>
                        {data.id}:{data.title}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Productspage
