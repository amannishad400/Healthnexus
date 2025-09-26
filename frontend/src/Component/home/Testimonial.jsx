import React from "react";

const Testimonial = () => {
  const testimonials = [
    { name: "Amit", text: "Excellent care and service!" },
    { name: "Sneha", text: "Doctors were very helpful." },
    { name: "Ravi", text: "Very professional and friendly staff." },
    { name: "Priya", text: "Highly recommend this hospital!" },
  ];

  return (
    <section className="container my-5">
      <h3 className="fw-bold text-center mb-5">What Our Patients Say</h3>

      <div className="row g-4">
        {testimonials.map((t, i) => (
          <div key={i} className="col-md-6 col-lg-4 mx-auto">
            <div className="card shadow-sm border-0 h-100 p-4 rounded-4">
              <div className="d-flex flex-column h-100">
                <p className="flex-grow-1 fst-italic">"{t.text}"</p>
                <h6 className="fw-bold mt-3 text-end">- {t.name}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
