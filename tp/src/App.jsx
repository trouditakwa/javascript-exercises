import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Destinations from "./components/Destinations/Destinations";
import Reservation from "./components/Reservation/Reservation";
function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Destinations />
        <Reservation />
      </main>
      <Footer />
    </div>
  );
}
export default App;