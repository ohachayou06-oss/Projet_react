import membre1 from '../assets/membre1.jpeg'; 
import membre2 from '../assets/membre2.jpeg';
import membre3 from '../assets/membre3.jpeg';

function Members() {
  const listeMembres = [
    { id: 1, nom: "Ayman El hansali", role: "président", photo: membre1 },
    { id: 2, nom: "WALID MESKI ", role: " VICE PRESIDENT", photo: membre2 },
    { id: 3, nom: "Mellali abdelilah", role: "Rh du club criot", photo: membre3 },
  ];

  return (
    <div className="container my-5" id='mbr'>
      <h3 className="text-center mb-4">Nos Membres</h3><br /><br />
      <div className="row justify-content-center g-4">
        {listeMembres.map((membre) => (
          <div key={membre.id} className="col-12 col-md-4">
            <div className="card h-100 text-center shadow-sm">
              <img 
                src={membre.photo} 
                className="card-img-top mx-auto mt-3 rounded-circle" 
                alt={membre.nom}
                style={{ width: '150px', height: '150px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{membre.nom}</h5>
                <p className="card-text text-muted">{membre.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Members;
