import { lazy, useState } from "react";

const scenes =
{
  startMenu: lazy(() => import("./components/StartMenu")),
  p01: lazy(() => import("./components/p01")),
  p02: lazy(() => import("./components/p02")),
  p03: lazy(() => import("./components/p03")),
  p04A: lazy(() => import("./components/p04A")),
  p04B: lazy(() => import("./components/p04B")),
  p05A: lazy(() => import("./components/p05A")),
  p06A: lazy(() => import("./components/p06A")),
  p07A: lazy(() => import("./components/p07A")),
  p08A: lazy(() => import("./components/p08A")),
  p09A: lazy(() => import("./components/p09A")),
  p10A: lazy(() => import("./components/p10A")),
  p11A: lazy(() => import("./components/p11A")),
  p12A: lazy(() => import("./components/p12A"))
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
