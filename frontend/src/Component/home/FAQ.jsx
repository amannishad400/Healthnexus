import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function FAQ() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [news, setNews] = useState([]);
  const navigate = useNavigate();

  // Add new FAQ
  async function addNews(e) {
    e.preventDefault();
    const newsData = { title, desc };
    try {
      const response = await axios.post("http://localhost:8000/api/news", newsData);
      if (response.data.msg === "Success") {
        alert("FAQ added successfully");
        setTitle("");
        setDesc("");
        getNews(); // refresh FAQ list
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Error while adding FAQ");
    }
  }

  // Get all FAQs
  async function getNews() {
    try {
      const response = await axios.get("http://localhost:8000/api/news");
      if (response.data.msg === "Success") {
        setNews(response.data.value);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // Admin validation
  function validation() {
    const data = localStorage.getItem("admin");
    if (data !== "admin@gmail.com") {
      navigate("/admin");
    }
  }

  useEffect(() => {
    validation();
    getNews();
  }, []);

  return (
    <section className="container my-5">
      <h3 className="fw-bold text-center mb-4">FAQs</h3>

      {/* FAQ List */}
      <div className="accordion" id="faqAccordion">
        {news.map((n, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded="false"
                aria-controls={`collapse${index}`}
              >
                {n.title}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className="accordion-collapse collapse"
              aria-labelledby={`heading${index}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">{n.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
