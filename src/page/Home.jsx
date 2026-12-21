import { useState } from "react";

import "../style/Home.css";
import "../style/Service.css";
import "../style/About.css";
import "../style/Project.css";
import "../style/Footer.css";

import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { FaArrowRight,FaCode,FaFacebook,FaYoutube } from "react-icons/fa6";
import { IoPlayOutline } from "react-icons/io5";
import { CgWebsite } from "react-icons/cg";
import { FiTool } from "react-icons/fi";
import { LuSend } from "react-icons/lu";
import { AiFillInstagram } from "react-icons/ai";

import Logo from "../img/logo.png"

const aboutImg = `${import.meta.env.BASE_URL}bg.png`;

function Home() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="home" id="home">
            {/* header */}
            <header className="header">
                <div className="logo">
                    <img src={Logo} width={50} alt="" />
                    <a href="#home" onClick={closeMenu}>AVEN</a>
                </div>

                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <RxHamburgerMenu />
                </button>

                <nav
                    id="main-navigation"
                    className={`navbar${menuOpen ? " is-open" : ""}`}
                    aria-label="Main navigation"
                >
                    <ul>
                        <li><a href="#home" onClick={closeMenu}>Home</a></li>
                        <li><a href="#service" onClick={closeMenu}>Service</a></li>
                        <li><a href="#about" onClick={closeMenu}>About</a></li>
                    </ul>
                </nav>

                <div className="contact-field">
                    <button className="contact-btn" type="button">
                        <MdOutlinePhoneEnabled className="contact-icon" aria-hidden="true" />
                        <span>Contact us</span>
                    </button>
                </div>
            </header>
            {/* main content */}
            <div className="main-content">
               <div className="content-text">
                    <p className="min-title">DIGITAL BUSINESS STUDIO</p>
                    <h2>Build Something <br/>
                        <span className="sub-h2">Extraordinary.</span>
                     </h2>
                    <span className="sub">We design, develop and elevate digital experience <br /> that help your business grow.</span>
               </div>
               <div className="buttons">
                    <button>Lets Talk <FaArrowRight className="btn-icon"/> </button>
                    <button>  
                        <div className="btn-section">
                            <IoPlayOutline className="btn-icon" />
                        </div>
                        Watch Showreel
                    </button>
               </div>
               <div className="content-bottom">
                    <span>Trusted by forward-thinking brands Mongolia</span>
               </div>
            </div>
            {/* service */}
            <div className="service" id="service">
                <div className="service-title">
                    <span>Our services.</span>
                    <h2>
                        What we <br /> <span>Offer.</span> 
                    </h2>
                </div>
                <div className="line"></div>
                <div className="service-cards">
                    <div className="card">
                        <FaCode className="card-icon"/>
                        <h2>Business website</h2>
                        <p>
                            A professional multi-page
                             website that builds your brand identity,
                              presents your services, and helps customers 
                              connect with your business online
                        </p>
                    </div>
                    <div className="card">
                        <CgWebsite className="card-icon"/>
                        <h2>Landing page</h2>
                        <p>
                            A modern, high-converting 
                            single-page website designed to
                             showcase your business, promote 
                             your services, and turn visitors 
                             into potential customers.
                        </p>
                    </div>
                    <div className="card">
                        <FiTool className="card-icon"/>
                        <h2>Website maintenance</h2>
                        <p>
                            Ongoing website support to keep your 
                            website secure, updated, fast, and running 
                            smoothly. Includes regular updates, technical 
                            checks, and minor content changes.
                        </p>
                    </div>
                </div>
            </div>
            {/* About */}
            <div className="about" id="about">
                <div className="about-image">
                    <img src={aboutImg} alt="Aven studio" />
                </div>
                <div className="about-cards">
                    <div className="card">
                        <h2>1+</h2>
                        <p>Years experience</p>
                    </div>
                    <div className="card">
                        <h2>100%</h2>
                        <p>Clients satisfaction</p>
                    </div>
                    <div className="card">
                        <h2>10+</h2>
                        <p>Projects delivered</p>
                    </div>
                </div>
                <div className="about-text">
                    <div className="about-title">
                        <span>About Aven</span>
                        <h2>A creative digital <br /> <span>Studio.</span></h2>
                    </div>
                    <p>
                        Aven is a modern digital studio focused 
                        on creating impactful web experiences, strong brands 
                        and innovative solutions.
                    </p>
                </div>
            </div>
            {/* Project */}
            <div className="project" id="project">
                <div className="project-title">
                    <span>OUR WORK</span>
                    <h2>Selected <br /> <span>Projects.</span></h2>
                </div>
                <div className="project-cards">
                    <div className="card">
                        <h2>Taken project name #1</h2>
                        <p>Type of platform`s name</p>
                    </div>
                    <div className="card">
                        <h2>Taken project name #2</h2>
                        <p>Type of platform`s name</p>
                    </div>
                    <div className="card">
                        <h2>Taken project name #3</h2>
                        <p>Type of platform`s name</p>
                    </div>
                </div>
                <div className="contact">
                    <div className="contact-text-section">
                        <LuSend className="contact-icon"/>
                        <div className="contact-text">
                            <h2>Have a projects in mind?</h2>
                            <p>Let`s turn your ideas into reality</p>
                        </div>
                    </div>
                    <div className="contact-button">
                        <button className="cta-btn" type="button">
                            Contact us
                            <FaArrowRight className="contact-btn-icon"/>
                        </button>
                    </div>
                </div>
            </div>
            {/* Footer */}
            <div className="footer">
                <div className="footer-left">
                    <a href="#">AVEN</a>
                    <p>2026 AVEN. All Rights reserved.</p>
                </div>
                <div className="footer-right">
                    <a href="#" aria-label="Facebook"><FaFacebook className="foot-icon"/></a>
                    <a href="#" aria-label="Instagram"><AiFillInstagram className="foot-icon"/></a>
                    <a href="#" aria-label="YouTube"><FaYoutube className="foot-icon"/></a>
                </div>
            </div>
        </div>
    );
}

export default Home;
