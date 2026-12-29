import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons'
import './Developer.css'


const Developer = (props) => {
    const { name, age, role, country, salary, image } = props.developer;
    const cartIcon = <FontAwesomeIcon icon={faSignOutAlt} />


    return (
        <div>
            <article class="developer-single">
                <div class="developer-img my-4">
                    <img src={image} alt="" />
                </div>
                <div class="developer-details">
                    <h3>Name:{name}</h3>
                    <p>Age: {age}</p>
                    <p>Country: {country}</p>
                    <p>Role:{role}</p>
                    <p>Salary: ${salary}</p>
                    <button className="btn-hire px-5 py-2" onClick={() => props.handleHireBtn(props.developer)}>{cartIcon} Hire</button>
                </div>
            </article>
        </div>
    );
};

export default Developer;