import Clenwise from "./sections/clenwise";
import Experience from "./sections/experience";
import Footer from "./sections/footer";
import Heatmap from "./sections/heatmap";
import MusicPlayer from "./sections/music-player";
import Profile from "./sections/profile";
import Projects from "./sections/projects";
import TotalVisits from "./sections/visits";

export default function Home() {
  return (
    <>
      <Clenwise />
      <TotalVisits />
      <main className="mx-auto max-w-3xl px-5">
        <Profile />
        <Experience />
        <Heatmap />
        <Projects />
        <Footer />
      </main>
      <MusicPlayer />
    </>
  );
}
