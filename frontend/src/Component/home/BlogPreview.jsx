import React from "react";

const BlogPreview = () => {
  const blogs = [
    { title: "Stay Hydrated", desc: "Drink at least 8 glasses of water daily." },
    { title: "Regular Exercise", desc: "Keep your body active for better health." },
    { title: "Balanced Diet", desc: "Include fruits and vegetables in every meal." },
  ];

  return (
    <section className="container my-5" data-aos="fade-up">
      <h3 className="fw-bold text-center mb-4">Latest Health Tips</h3>
      <div className="row g-4">
        {blogs.map((b, i) => (
          <div key={i} className="col-md-4">
            <div className="card shadow-sm h-100 rounded-4 p-3 hover-shadow-lg">
              <div className="d-flex flex-column h-100">
                <h5 className="fw-bold">{b.title}</h5>
                <p className="text-muted flex-grow-1">{b.desc}</p>
                <button className="btn btn-outline-primary btn-sm mt-auto">
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogPreview;
