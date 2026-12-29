import React from 'react';
import './Header.css'

const Header = () => {
    return (
        <div className='head'>
            <h1>Let's Build A Company of <span className="blue"> Web Developers</span></h1>
            <p>We don't just build websites, we build websites that SELLS</p>
            <h2>Total Budget: <span className="blue"> $50 Million</span></h2>
        </div>
    );
};

export default Header;