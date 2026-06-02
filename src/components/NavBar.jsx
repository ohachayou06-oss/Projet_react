function Navbar(){
    return(
        <nav className="navbar navbar-expand bg-dark navbar-dark sticky-top">
            <div className="container-fluid d-flex justify-content-between align-items-center">
                <a className="navbar-brand fw-bold text-info" href="#home">
                RC RoboClub
                </a>
                <div className="navbar-nav gap-3">
                    <a className="nav-link text-white" href="#Home  ">Home</a>
                    <a className="nav-link text-white" href="#info">About</a>
                    <a className="nav-link text-white" href="#projects">Projects</a>
                    <a className="nav-link text-info fw-bold" href="#contact">Contact</a>
                </div>

            </div>
        </nav>
    )
}
export default Navbar;