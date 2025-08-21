
import { Outlet, Link } from "react-router-dom";
import  React from 'react'
import Styles from './photo.module.css';




const Layout = () =>{


    return(

        <>
        <div className={Styles.NAVBARR}>
          <nav className="navbar navbar-expand-lg">
            <a className={Styles.navbarbrand} href="#"></a>
            <button className={Styles.NAVBARTOGGLER} type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <i className="fa fa-bars"></i>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              {/* <ul className="navbar-nav ml-auto"> */}
              <ul className={'${stylnavbar-nav} ml-auto'}>



                {/* {`bi bi-list ${Styles.mobileNavToggle} d-xl-none`} */}
                <li className="nav-item">
                  <a className={Styles.NAVLINK} href="#top">HOME</a>
                </li>
                <li className="nav-item">
                  <a className={Styles.NAVLINK} href="#about">ABOUT ME</a>
                </li>
                <li className="nav-item">
                  <a className={Styles.NAVLINK} href="#resume">RESUME</a>
                </li>
                <li className="nav-item">
                  <a className={Styles.NAVLINK} href="#services">Calculator</a>
                </li>
                <li className="nav-item">
                  <a className={Styles.NAVLINK} href="#contact">CONTACT</a>
                </li>
                
              </ul>
              
            </div>
            
          </nav>
          
        </div>
        <Outlet />
        </>
    )
}

export default Layout