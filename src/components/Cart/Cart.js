import React from 'react';

import './Cart.css'

const Cart = props => {


    const { cart, devName } = props;
    let total = 0;

    for (const developer of cart) {
        total = total + developer.salary;

    }


    console.log(devName);

    return (
        <div className='cart'>
            <h3>Developers Added:{props.cart.length}</h3> <br />
            <h4>Total Cost: ${total}</h4>
            <br />
            <h4>Hired Developers:</h4>
            {
                (devName != 0 && devName.map(Name =>
                    <ul>
                        <li>
                            {Name.name}
                        </li>
                    </ul>
                )
                )
            }
        </div>
    );
};

export default Cart;