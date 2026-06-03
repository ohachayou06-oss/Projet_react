const eventsData = [
  {
    id: 1,
    title: " Arduino 101 : Lance ton aventure !",
    subtitle: "Viens apprendre à programmer et réaliser ton tout premier projet en partant de zéro.",
    date: "15 Octobre 2026",
    time: "14:00 - 17:00",
    location: "FSBM Amphi-3",
    image: "/src/assets/event1.png",
  },
  {
    id: 2,
    title: " Battle of Bots : Robo-Sumo !",
    subtitle: "Prépare ton robot et viens concourir pour la première place. Qui sera le champion ?",
    date: "22 Novembre 2026",
    time: "09:00 - 18:00",
    location: "FSBM Amphi-3",
    image: "/src/assets/event2.jpg",
  },
  {
    id: 3,
    title: " Portes Ouvertes : Tech Expo",
    subtitle: "Découvre les créations des membres du club, fais le plein d'idées et plonge dans la robotique !",
    date: "05 Décembre 2026",
    time: "10:00 - 16:00",
    location: "FSBM Amphi-3",
    image: "/src/assets/event3.png",
  }
];

const Events = () => {
  return (
    <div className="container py-5" id='Events'>
      <h2 className="text-center mb-5 fw-bold">Events</h2>
      
      
      <div className="row g-4">
        
        {eventsData.map((event) => (
          <div key={event.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0">
              <img src={event.image} className="card-img-top" alt={event.title} />
              
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold text-primary">{event.title}</h5>
                
                <p className="card-text mb-1">
                  <strong>Date:</strong> {event.date}
                </p>
                <p className="card-text mb-3">
                  <strong>Lieu:</strong> {event.location}
                </p>
                <p className="card-text ">{event.subtitle}</p>
              </div>
              
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Events;