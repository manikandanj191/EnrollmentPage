import { FaBell, FaUserCircle, FaGraduationCap } from "react-icons/fa";
import "./../styles/training.css";

const Header = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning ☀️"
      : hour < 17
      ? "Good Afternoon 🌤️"
      : "Good Evening 🌙";

  return (
    <header className="header">

      <div className="header-left">

        <div className="title">

          <FaGraduationCap className="title-icon" />

          <div>

            <p className="greeting">{greeting}</p>

            <h1>Training Enrollment Dashboard</h1>

            <p className="subtitle">
              Manage employee course assignments and monitor learning progress.
            </p>

            <p className="date">{today}</p>

          </div>

        </div>

      </div>

      <div className="header-right">

        <button className="notification-btn">

          <FaBell />

        </button>

        <div className="profile">

          <FaUserCircle className="profile-icon" />

          <div>

            <h4>Admin</h4>

            <p>HR Manager</p>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;