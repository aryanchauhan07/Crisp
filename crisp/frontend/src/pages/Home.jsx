import Video from "../components/home/Video";
import HomeHeroText from "../components/home/HomeHeroText";
import HomeBottomText from "../components/home/HomeBottomText";
import Navbar from "../components/Navigation/Navbar";
import NavContext from '/src/context/NavContext.jsx';

export default function Home({ user }) {
  return (
    <NavContext>
      <div className="text-white relative">
        <Navbar user={user} />

        <div className="h-screen w-screen fixed top-0 left-0">
          <Video />
        </div>

        <div className="h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between z-10">
          <HomeHeroText />
          <HomeBottomText user={user} />
        </div>
      </div>
    </NavContext>
  );
}
