import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const SocialAuthRedirect = ({ setUser }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      const params = new URLSearchParams(location.search);
      const userParam = params.get("user");
      if (!userParam) return navigate("/?error=missing_user");
      const user = JSON.parse(atob(decodeURIComponent(userParam)));
      setUser(user);
      navigate("/dashboard");
    } catch (e) {
      navigate("/?error=invalid_user_payload");
    }
  }, [location.search, navigate, setUser]);

  return null;
};

export default SocialAuthRedirect;
