import React from "react";
import { useState } from "react";
function Hero() {
    const [affichFormulaire, setaffichFormulaire] = useState(false);
    const validerInscription = (e) => {
        e.preventDefault();
        alert("Succes");
        setaffichFormulaire(false); 
    };
    return(
        <>
            <div className="d-flex mt-5 px-4 align-items-center gap-4" id="Home">
                <div className="rounded-circle overflow-hidden flex-shrink-0 bg-secondary" style={{width: '450px', height: '450px', margin:'30px'}}>
                    <img src="/src/assets/logoo.jpeg"alt="Robotics Club" className="img-fluid w-100 h-100 " style={{objectFit :'cover'}}/>
                </div>
                <div>
                    <h1 className="fw-bold text-primary mb-1 display-4 ">Club Criot robotique et iot</h1>
                    <p className="lead mt-3">Découvrez nos activités, événements et projets pour développer vos compétences en informatique.</p>
                    <button  className="btn btn-primary btn-lg mt-3" style={{width:'150px'}} onClick={() => setaffichFormulaire(true)}>
                        Rejoindre le club
                    </button>

                </div>
                
            </div>

            {affichFormulaire && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: 1050,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="bg-white p-4 rounded shadow" style={{ width: '400px', maxWidth: '90%' }}>
                        <h3 className="mb-4 text-center">Rejoindre le Club </h3>
                        
                        <form onSubmit={validerInscription}>
                            <div className="mb-3">
                                <label className="form-label">Nom Complet</label>
                                <input type="text" className="form-control" placeholder="Entrez votre nom" required />
                            </div>
                            
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-control" placeholder="exemple@email.com" required />
                            </div>
                            
                            <div className="mb-4">
                                <label className="form-label">Filière / Niveau</label>
                                <input type="text" className="form-control" placeholder="Ex: 1ère année Info" required />
                            </div>
                            
                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-success w-50">
                                    Envoyer
                                </button>
                                <button type="button" className="btn btn-danger w-50" onClick={() => setaffichFormulaire(false)}>
                                    Fermer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
            
            
        </>
    )
    
}
export default Hero;