import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Save user in browser
    const user = { name, email, password };
    localStorage.setItem("bankUser", JSON.stringify(user));
    alert("Account Created Successfully! Now Login Pannunga!");
    navigate("/login");
  };

  return (
    <div className="container">
      <h1>Create Account</h1>
      <form className="form" onSubmit={handleSignup}>
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required /> 
        <br></br>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <br></br>
        <input type="password" placeholder="Create Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <br></br>
        <button>Create Account</button>
      </form>
      <p style={{ marginTop: '15px' }}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default Signup;