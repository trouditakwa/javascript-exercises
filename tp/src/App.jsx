
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Destinations from "./components/Destinations/Destinations";
import Reservation from "./components/Reservation/Reservation";
import Login from "./components/Login/Login";
import Apropos from "./components/Apropos/Apropos";
import Accueil from "./components/Acceuil/Acceuil";

function App() {
  return (
    <div className="App">
      <Header />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
