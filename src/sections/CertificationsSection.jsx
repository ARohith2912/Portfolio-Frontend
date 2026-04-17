import { useEffect, useState } from "react";
import API from "../api/axios";

function CertificationsSection() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/certifications")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="certifications" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">Certifications</h2>

        <div className="row g-4">
          {data.length > 0 ? (
            data.map(cert => (
              <div key={cert.id} className="col-md-4">
                <div className="card-custom h-100 text-center">

                  <h5 className="mb-2">{cert.title}</h5>

                  <p className="text-primary mt-auto pt-2">
    {cert.issuer}
  </p>

                  <small className="text-secondary">
                    {cert.year}
                  </small>

                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No certifications found</p>
          )}
        </div>

      </div>
    </section>
  );
}

export default CertificationsSection;