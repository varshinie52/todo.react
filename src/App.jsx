
import Student from "./s";
import Navbar from "./welcome";
import Footer from "./f";

function App() {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f1f5f9",
      minHeight: "100vh"
    }}>
      <Navbar />
      <Student />
      <Footer />
    </div>
  );
}

export default App;
