import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("userId");
    if (!user) navigate("/");
  }, []);

  return <h2>Welcome Home 🎉</h2>;
}

export default Home;