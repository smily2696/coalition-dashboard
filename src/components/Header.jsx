import "../App.css";
function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h2>Tech.Care</h2>
      </div>

      <nav>
        <ul>
          <li>Overview</li>
          <li className="active-nav">Patients</li>
          <li>Schedule</li>
          <li>Message</li>
          <li>Transactions</li>
        </ul>
      </nav>

      <div className="doctor">
        <h4>Dr. Cameron Williamson</h4>
        <p>General Practitioner</p>
      </div>
    </header>
  );
}

export default Header;
