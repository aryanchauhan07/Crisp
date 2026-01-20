import { useContext } from "react";
import { NavbarContext } from "../../context/NavContext"; // import the actual context, not the wrapper
import FullScreenNav from "./FullScreenNav";
import logo from "../../assets/logo.svg";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [navOpen, setNavOpen] = useContext(NavbarContext);

  return (
    <>
      <div className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-6 z-50">
        
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} className="h-10" />
          {/* <span className="font-bold text-xl text-white">Crisp AI</span> */}
        </Link>

        <button
          onClick={() => setNavOpen(true)}
          className="text-white text-3xl"
        >
          ☰
        </button>
      </div>

      <FullScreenNav />
    </>
  );
}
