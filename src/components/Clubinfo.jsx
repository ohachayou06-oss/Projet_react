function Clubinfo() {
    return(
            <section className="container py-5" id="info">

                <h2 className="text-center mb-5">
                    À propos du club
                </h2>

                <div className="row">

                    <div className="col-md-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                        <h4>📌 Qui sommes-nous ?</h4>
                        <p>
                            Le Club Informatique est un espace
                            dédié aux étudiants passionnés par
                            la programmation, les technologies
                            et l'innovation.
                        </p>
                        </div>
                    </div>
                    </div>

                    <div className="col-md-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                        <h4>🎯 Notre objectif</h4>
                        <p>
                            Développer les compétences techniques
                            des étudiants à travers des ateliers,
                            formations et projets collaboratifs.
                        </p>
                        </div>
                    </div>
                    </div>

                    <div className="col-md-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                        <h4>🚀 Nos activités</h4>

                        <ul>
                            <li>Hackathons</li>
                            <li>Ateliers React</li>
                            <li>Conférences</li>
                            <li>Compétitions</li>
                        </ul>

                        </div>
                    </div>
                    </div>

                </div>

            </section>
            )
    
}
export default Clubinfo;