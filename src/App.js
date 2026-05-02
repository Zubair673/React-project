import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const navLinks = [
    { name: "Home" },
    { name: "About" },
    { name: "Services" },
    { name: "Contact" }
  ];

  const mainData = [
    { name: "React", desc: "UI Library" },
    { name: "Props", desc: "Data passing method" },
    { name: "Components", desc: "Reusable blocks" }
  ];

  return (
    <div>
      <Navbar brand="My Website" links={navLinks} />

      <Main title="Welcome to React App" data={mainData} />

      <Footer text="© 2026 My Website" />
    </div>
  );
}

export default App;