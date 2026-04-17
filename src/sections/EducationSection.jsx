import { useEffect, useState } from "react";
import API from "../api/axios";

function EducationSection() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/education/user/1")
      .then(res => setData(res.data));
  }, []);

  return (
    <section id="education" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">Education</h2>

        <div className="row g-4">
          {data.map(ed => (
            <div key={ed.id} className="col-md-6">
              <div className="card shadow border-0 h-100">
                <div className="card-body">
                  <h5>{ed.degree}</h5>
                  <h6 className="text-muted">{ed.institution}</h6>
                  <p>{ed.startYear} - {ed.endYear}</p>
                  <b>{ed.grade}</b>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default EducationSection;