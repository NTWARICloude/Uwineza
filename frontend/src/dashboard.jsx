import { Link, useNavigate } from "react-router-dom";
import "./dashboard.css";

export default function Dashboard() {
    const navigate=useNavigate();
    const HandleLogaut=(e)=>{
        e.preventDefault();
        navigate("/")
    }
  return (
    <div className="dashboard">
      <h1>Welcome Dashboard</h1>

      <nav>
        <Link to="/student">Student</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/teacher">Teacher</Link>
        
      </nav>
      <button type="logout">logout</button>
    </div>
  );
}