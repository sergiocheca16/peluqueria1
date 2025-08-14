import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Servicios from "./components/Servicios";
import ReservaForm from "./components/ReservaForm";
import ListaReservas from "./components/ListaReservas";
import Login from "./components/Login";
import Location from "./components/Location";
import ScrollTopButton from "./components/ScrollTopButton";
import Lobby from "./components/Lobby";

function App() {
  return (
    <div>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Lobby />
              <Servicios />
              <ReservaForm />
              <Location />
            </>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/reservas" element={<ListaReservas />} />
        </Routes>
      </main>
      <Footer />
      <ScrollTopButton />
    </div>
  );
}

export default App;
