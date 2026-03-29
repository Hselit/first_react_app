import React from 'react';

const NavBarComponent = (props) => {
    return (
        <nav className="navbar navbar-light bg-light">
            <a className="navbar-brand" href="#">Navbar</a>
            <span className="badge badge-pill badge-secondary">{props.counter.filter(c => c.value > 0).length}</span>
        </nav>
    )

}

export default NavBarComponent;