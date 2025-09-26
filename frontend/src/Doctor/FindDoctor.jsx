import React, { useEffect, useState } from "react";
import axios from "axios";

function FindDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Fetch doctors from backend
  useEffect(() => {
    async function getDoctors() {
      try {
        const response = await axios.get("http://localhost:8000/api/doctor");
        if (response.data.msg === "Success") {
          setDoctors(response.data.value);
          setFilteredDoctors(response.data.value);

          // Extract unique departments
          const dept = [...new Set(response.data.value.map((d) => d.spe))];
          setDepartments(dept);
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    }
    getDoctors();
  }, []);

  // Handle search input
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearch(query);

    if (query.trim() === "") {
      setSuggestions([]);
      setFilteredDoctors(doctors);
    } else {
      const filtered = doctors.filter((d) =>
        d.name.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered); // for autocomplete
      setFilteredDoctors(filtered); // for department accordion
    }
  };

  // When user clicks suggestion
  const selectDoctor = (doctor) => {
    setSearch(doctor.name);
    setSelectedDoctor(doctor);
    setSuggestions([]);
  };

  return (
    <section className="container my-5">
      <h3 className="fw-bold text-center mb-4">Find a Doctor</h3>

      {/* Search Box */}
      <div className="row mb-4 position-relative">
        <div className="col-md-6 mx-auto">
          <input
            type="text"
            className="form-control rounded-pill px-3"
            placeholder="Search doctor by name..."
            value={search}
            onChange={handleSearch}
          />
          {/* Autocomplete suggestions */}
          {suggestions.length > 0 && (
            <ul
              className="list-group position-absolute w-100"
              style={{ zIndex: 1000, maxHeight: "200px", overflowY: "auto" }}
            >
              {suggestions.map((doc) => (
                <li
                  key={doc._id}
                  className="list-group-item list-group-item-action"
                  onClick={() => selectDoctor(doc)}
                  style={{ cursor: "pointer" }}
                >
                  Dr. {doc.name} ({doc.spe})
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Departments Accordion */}
      <div className="accordion" id="departmentsAccordion">
        {departments.map((dept, index) => {
          const deptDoctors = filteredDoctors.filter((d) => d.spe === dept);
          return (
            <div key={index} className="accordion-item">
              <h2 className="accordion-header" id={`heading-${index}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse-${index}`}
                  aria-expanded="false"
                  aria-controls={`collapse-${index}`}
                >
                  {dept} ({deptDoctors.length})
                </button>
              </h2>
              <div
                id={`collapse-${index}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading-${index}`}
                data-bs-parent="#departmentsAccordion"
              >
                <div className="accordion-body">
                  {deptDoctors.length > 0 ? (
                    <ul className="list-group">
                      {deptDoctors.map((d) => (
                        <li
                          key={d._id}
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >
                          <span>Dr. {d.name}</span>
                          <a
                            href={`/doctor/${d._id}`}
                            className="btn btn-sm btn-primary"
                          >
                            View Profile
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">No doctors found.</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Doctor Info */}
      {selectedDoctor && (
        <div className="mt-4 p-3 border rounded">
          <h5>Selected Doctor:</h5>
          <p>
            Dr. {selectedDoctor.name} ({selectedDoctor.spe})
          </p>
          <a
            href={`/doctor/${selectedDoctor._id}`}
            className="btn btn-primary btn-sm"
          >
            View Profile / Book Appointment
          </a>
        </div>
      )}
    </section>
  );
}

export default FindDoctor;
