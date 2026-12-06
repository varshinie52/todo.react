
function Navbar() {
  return (
    <nav style={{
      padding: "18px 40px",
      backgroundColor: "#172554",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h2>🎓 Student Hub</h2>

      <div>
        <a href="#home" style={{color:"white", margin:"12px", textDecoration:"none"}}>Home</a>
        <a href="#register" style={{color:"white", margin:"12px", textDecoration:"none"}}>Register</a>
        <a href="#contact" style={{color:"white", margin:"12px", textDecoration:"none"}}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
