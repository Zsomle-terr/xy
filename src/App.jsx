import { lazy, useState } from "react";

const scenes =
{
  startMenu: lazy(() => import("./components/StartMenu"))
};
//shit shitaadsda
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
