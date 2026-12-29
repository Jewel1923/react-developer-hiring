import React from 'react';
import { useEffect, useState } from 'react';
import Developer from '../developer/Developer';
import './Employee.css'
import Cart from './../Cart/Cart';

const Employee = () => {
    const [developers, setDevelopers] = useState([]);
    const [cart, setCart] = useState([])
    const [devName, setDevName] = useState([])
    useEffect(() => {
        fetch('./employer.JSON')
            .then(res => res.json())
            .then(data =>
                setDevelopers(data)
            )
    }, [])

    const handleHireBtn = (developer) => {
        const newCart = [...cart, developer]
        setCart(newCart)
        const newName = [...devName, developer]
        setDevName(newName)
    }
    return (
        <div className='employee-container'>
            <div className="developer-container">

                {
                    developers.map(developer => <Developer
                        developer={developer}
                        key={developer.key}
                        handleHireBtn={handleHireBtn}
                        name={developer.name}
                    ></Developer>)
                }
            </div>
            <div className="cart-container">
                <Cart cart={cart} devName={devName}></Cart>
            </div>
        </div>
    );
};

export default Employee;