import { useEffect, useState } from "react";
import API from "../api/axios";

function Profile() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    API.get("/profile/1")
      .then((res) => setProfile(res.data || {}))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="section text-center">
      <h1 className="fw-bold display-4">{profile.name}</h1>
      <h4 className="text-muted mb-3">{profile.title}</h4>

      <p className="w-50 mx-auto">{profile.bio}</p>

      <div className="mt-3">
        {profile.resumeUrl && (
          <a
            href={`http://localhost:8080/${profile.resumeUrl}`}
            className="btn btn-dark me-2"
          >
            Download Resume
          </a>
        )}
      </div>
    </div>
  );
}

export default Profile;