import { lazy, useState } from "react";

const scenes =
{
  startMenu: lazy(() => import("./components/StartMenu")),
  p01: lazy(() => import("./components/p01")),
  p02: lazy(() => import("./components/p02")),
  p03: lazy(() => import("./components/p03"))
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
