import { useCallback, useState } from "react";
import "./App.css";
import AiFinder from "./Components/AiFinder/AiFinder";
import Banner from "./Components/Banner/Banner";
import DisplayRow from "./Components/DisplayRow/DisplayRow";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";

function App() {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const closeAi = useCallback(() => setIsAiOpen(false), []);

  return (
    <>
      <Header onAskAI={() => setIsAiOpen(true)} />
      <Banner />
      <DisplayRow />
      <Footer />
      {isAiOpen && <AiFinder onClose={closeAi} />}
    </>
  );
}

export default App;
