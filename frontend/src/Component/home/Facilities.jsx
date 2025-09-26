import React from "react";
import { FaCapsules, FaFlask, FaAmbulance } from "react-icons/fa"; // Icons from react-icons

const Facilities = () => {
  const facilities = [
    { name: "Pharmacy", icon: <FaCapsules size={40} /> },
    { name: "Laboratory", icon: <FaFlask size={40} /> },
    { name: "Ambulance", icon: <FaAmbulance size={40} /> },
  ];

  return (
    <section className="container my-5">
      <h3 className="fw-bold text-center mb-4">Facilities</h3>
      <div className="row">
        {facilities.map((f, i) => (
          <div key={i} className="col-md-4 mb-3">
            <div
              className="card shadow-sm h-100 d-flex flex-column align-items-center justify-content-center p-4 border-0"
              style={{
                borderRadius: "20px",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 20px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <div className="text-primary mb-3">{f.icon}</div>
              <h5 className="fw-bold">{f.name}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
