import Herosection from "./components/Sections/Herosection";
import Storysection from "./components/Sections/Storysection";
import { ThemeToggle } from "./components/curtain-theme-toggle";
import { ButtonRotate } from "./components/button-rotate";
import Integration from "./components/Sections/Itegration";
import JaggedTransition from "./components/JaggedTransition";

const App = () => {
  return (
    <>
      {/* Curtain Theme Toggle — fixed in top-right corner */}
      <div className="fixed top-[10px] right-[10px] sm:top-[16px] sm:right-[20px] z-[10000]">
        <ThemeToggle variant="icon" />
      </div>
      <div className="fixed top-[10px] left-[10px] sm:top-[16px] sm:left-[20px] z-10000">
        <ButtonRotate />
      </div>
      <Herosection />

      {/* Torn-paper transition: Hero → Story */}
      <JaggedTransition
        topColor="#FDFDFD"
        bottomColor="#fd5200"
        topColorDark="#111111"
        bottomColorDark="#fd5200"
        height="300px"
        noiseScale={3.5}
        edgeThickness={0.14}
        edgeGlow={0.4}
      />

      <Storysection />

      {/* Torn-paper transition: Story → Integration */}
      <JaggedTransition
        topColor="#000000"
        bottomColor="#ffffff"
        topColorDark="#000000"
        bottomColorDark="#000000"
        height="300px"
        noiseScale={3.0}
        edgeThickness={0.12}
        edgeGlow={0.3}
      />

      <Integration />
    </>
  );
};

export default App;