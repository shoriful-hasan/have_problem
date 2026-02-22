import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Roots from '../Roots/Roots';

const Header = () => {
    return (
        <div>
            <h2>this are header</h2>
            <NavLink style={{'marginRight' : '10px'}} to='home'>Home</NavLink>
            <NavLink to='about'>about</NavLink>

           <Roots></Roots>
        </div>
    );
};

export default Header;