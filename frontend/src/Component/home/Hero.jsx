import React, { useState } from "react";
import axios from "axios";
import heroImg from "../../assets/images/hero-illustration.png";

function Hero() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setResults([]);
      return;
    }

    try {
      const res = await axios.get(`http://localhost:8000/api/doctor/search?q=${value}`);
      if (res.data.msg === "Success") {
        setResults(res.data.value);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section
      className="hero-section d-flex align-items-center text-center text-lg-start py-5"
      style={{
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
        minHeight: "70vh",
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-lg-6">
            <h1 className="fw-bold display-4">Your Health, Our Priority</h1>
            <p className="lead mt-3 text-muted">
              Book appointments, find doctors, and manage health records – all in one place.
            </p>

            {/* Search Bar */}
            <div className="input-group mt-4 shadow-sm rounded-pill overflow-hidden">
              <input
                type="text"
                className="form-control border-0"
                placeholder="Search doctors, specialties..."
                value={query}
                onChange={handleSearch}
              />
              <button className="btn btn-primary px-4">Search</button>
            </div>

            {/* Search Results */}
            {results.length > 0 && (
              <div className="mt-3">
                {results.map((doc) => (
                  <div key={doc._id} className="card shadow-sm mb-2 p-2">
                    <strong>{doc.name}</strong> — <span>{doc.spe}</span>
                  </div>
                ))}
              </div>
            )}

            {results.length === 0 && query.trim() !== "" && (
              <p className="text-danger mt-3">No matching doctors found.</p>
            )}
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center mt-4 mt-lg-0">
            <img
              src={heroImg}
              alt="Healthcare"
              className="img-fluid"
              style={{ maxWidth: "400px", animation: "float 3s ease-in-out infinite" }}
            />
          </div>
        </div>
      </div>

      {/* Floating animation for image */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </section>
  );
}

export default Hero;
