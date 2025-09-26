import React from "react";
import { Link } from "react-router-dom";
import { FaUserPlus, FaUserMd, FaSearch, FaCalendarCheck } from "react-icons/fa";

function QuickLinks() {
  const links = [
    {
      title: "Register as Patient",
      desc: "Join and manage your appointments easily.",
      icon: <FaUserPlus size={36} className="text-primary mb-2" />,
      link: "/reg",
    },
    {
      title: "Register as Doctor",
      desc: "Manage your patients and schedule effectively.",
      icon: <FaUserMd size={36} className="text-success mb-2" />,
      link: "/",
    },
    {
      title: "Find Doctors",
      desc: "Browse all doctors available in the hospital.",
      icon: <FaSearch size={36} className="text-info mb-2" />,
      link: "/finddoc",
    },
    {
      title: "Login & Book Appointment",
      desc: "Choose a doctor and schedule your visit.",
      icon: <FaCalendarCheck size={36} className="text-warning mb-2" />,
      link: "/login",
    },
  ];

  return (
    <section className="py-5 bg-light" data-aos="fade-up">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Quick Access</h2>
        <div className="row g-4">
          {links.map((item, index) => (
            <div key={index} className="col-md-3">
              <Link to={item.link} className="text-decoration-none text-dark">
                <div className="card h-100 shadow-sm border-0 rounded-4 p-3">
                  <div className="d-flex flex-column align-items-center">
                    {item.icon}
                    <h5 className="fw-bold">{item.title}</h5>
                    <p className="text-muted small">{item.desc}</p>
                    <button className="btn btn-outline-primary btn-sm mt-auto">
                      Go
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuickLinks;



