import { lazy, useState } from "react";
import p04B from "./components/p04B";

const scenes =
{
  startMenu: lazy(() => import("./components/StartMenu")),
  p01: lazy(() => import("./components/p01")),
  p02: lazy(() => import("./components/p02")),
  p03: lazy(() => import("./components/p03")),
  p04A: lazy(() => import("./components/p04A")),
  p04B: lazy(() => import("./components/p04B"))
};

function App()
{
  const [currentScene, setCurrentScene] = useState("startMenu");
  const CurrScene = scenes[currentScene];

  if(!CurrScene) return <p>Bomba</p>;
  
  return (
    <>
      <main>
        <CurrScene setCurrentScene={setCurrentScene}/>
      </main>
    </>
  );
}

export default App
