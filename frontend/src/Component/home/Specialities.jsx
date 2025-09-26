import React from "react";

const Specialities = () => {
  const specialities = [
    { name: "Cardiology", img: "/images/cardio.jpg" },
    { name: "Orthopedic", img: "/images/ortho.jpg" },
    { name: "Neurology", img: "/images/neuro.jpg" },
  ];

  return (
    <section className="container my-5" data-aos="fade-up">
      <h3 className="fw-bold text-center mb-4">Our Specialities</h3>
      <div className="row g-4">
        {specialities.map((s, i) => (
          <div key={i} className="col-md-4">
            <div className="card overflow-hidden rounded-4 shadow-sm position-relative h-100">
              <img
                src={s.img}
                alt={s.name}
                className="card-img-top img-fluid"
                style={{ height: "250px", objectFit: "cover", transition: "transform 0.3s" }}
              />
              {/* Gradient overlay */}
              <div className="card-img-overlay d-flex align-items-end p-0">
                <div className="w-100 bg-gradient bg-dark bg-opacity-50 text-center py-2">
                  <h5 className="text-white m-0">{s.name}</h5>
                </div>
              </div>
              {/* Hover zoom effect */}
              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center opacity-0 hover-opacity-100 transition">
                <span className="btn btn-primary">Explore</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Specialities;
