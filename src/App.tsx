import { Welcome } from "./components/Welcome.tsx";

function App() {
  return (
    <div>
      <Welcome name="Bruce" alias="Batman" />
      <Welcome name="Clark" alias="Superman" />
      <Welcome name="Diana" alias="WonderWoman" />
    </div>
  );
}

export default App;
