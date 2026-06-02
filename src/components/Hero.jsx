function Hero() {
    return(
        <>
            <div className="d-flex mt-5 px-4 align-items-center gap-4" id="Home">
                <div className="rounded-circle overflow-hidden flex-shrink-0 bg-secondary" style={{width: '450px', height: '450px', margin:'30px'}}>
                    <img src="/src/assets/Logo.jpg"alt="Robotics Club" className="img-fluid w-100 h-100 " style={{objectFit :'cover'}}/>
                </div>
                <div>
                    <h1 className="fw-bold text-primary mb-1 display-4 ">RoboClub</h1>
                    <p className="lead mt-3">Découvrez nos activités, événements et projets pour développer vos compétences en informatique.</p>
                    <button className="btn btn-primary btn-lg mt-3" style={{width:'150px'}}>
                        Rejoindre le club
                    </button>

                </div>
                
            </div>
            
            
            
        </>
    )
    
}
export default Hero;