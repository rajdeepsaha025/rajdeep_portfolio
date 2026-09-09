import Herosection from "./components/Sections/Herosection";
import Storysection from "./components/Sections/Storysection";
import { ThemeToggle } from "./components/curtain-theme-toggle";
import { ButtonRotate } from "./components/button-rotate";
import Integration from "./components/Sections/Itegration";
import JaggedTransition from "./components/JaggedTransition";
import { CloudShader } from "./components/ui/cloud-shader";

const App = () => {
  return (
    <>
      {/* Curtain Theme Toggle — fixed in top-right corner */}
      <div className="fixed top-[10px] right-[10px] sm:top-[16px] sm:right-[20px] z-[10000]">
        <ThemeToggle variant="icon" defaultTheme="light" />
      </div>
      <div className="fixed top-[10px] left-[10px] sm:top-[16px] sm:left-[20px] z-10000">
        <ButtonRotate />
      </div>
      <div className="relative w-full">
        <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
          <CloudShader className="h-full w-full" />
        </div>
        <div className="relative z-10">
          <Herosection />
          
          {/* Torn-paper transition: Hero → Story */}
          <JaggedTransition
            transparentTop={true}
            topColor="#FDFDFD"
            bottomColor="#fd5200"
            topColorDark="#111111"
            bottomColorDark="#fd5200"
            height="300px"
            noiseScale={3.5}
            edgeThickness={0.14}
            edgeGlow={0.4}
          />
        </div>
      </div>

      <Storysection />

      {/* Torn-paper transition: Story → Integration */}
      <JaggedTransition
        topColor="#000000"
        bottomColor="#ffffff"
        topColorDark="#000000"
        bottomColorDark="#111111"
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