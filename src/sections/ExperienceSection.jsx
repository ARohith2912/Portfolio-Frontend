import { useEffect, useState } from "react";
import API from "../api/axios";

function ExperienceSection() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/experience/user/1")
      .then(res => setData(res.data))
      .catch(() => setData([]));
  }, []);

  return (
    <section id="experience" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">Experience</h2>

        <div className="row">
          {data.length > 0 ? (
            data.map(exp => (
              <div key={exp.id} className="col-md-6 mb-4">
                <div className="card-custom h-100">

                  <h5>{exp.role}</h5>
                  <h6 className="text-primary">{exp.company}</h6>

                  <p className="small">
                    {exp.startDate} - {exp.endDate || "Present"}
                  </p>

                  <p>{exp.description}</p>

                </div>
              </div>
            ))
          ) : (
            <p className="text-center">Fresher - No experience yet</p>
          )}
        </div>
      </div>
    </section>
  );
}
export default ExperienceSection;