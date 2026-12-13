import { useState } from "react";
import Portfolio from "./components/portfolio";
import About from "./components/about";

function App() {
  const [showAbout, setShowAbout] = useState(false);

  return showAbout ? (
    <About onBack={() => setShowAbout(false)} />
  ) : (
    <Portfolio onNext={() => setShowAbout(true)} />
  );
}

export default App;