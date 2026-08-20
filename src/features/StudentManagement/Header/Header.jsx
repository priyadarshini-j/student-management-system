import React from "react";
import "./Header.css";


function Header({ searchStudentName, setSearchStudentName }) {
    return <header className="header-container">
        <div className="title-card">
            <span className="first-letter">S</span>
            <span className="title-name">ScholorSync</span>
        </div>
        <div className="search-container">
            <div><input className="search-data"
                type="text"
                placeholder="Search Student ..."
                value={searchStudentName}
                onChange={(e) => setSearchStudentName(e.target.value)}
            ></input>
            </div>
            <div className="add">JP</div>

        </div>
    </header>

}

export default Header