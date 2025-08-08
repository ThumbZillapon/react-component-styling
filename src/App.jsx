import "./App.css";
import { Button } from "./components/Button";
import { Alert } from "./components/Alert";
import Frown from "./assets/frown.svg?url";
import Triangle from "./assets/alert-triangle.svg?url";
import Circle from "./assets/alert-circle.svg?url";
import Check from "./assets/check-circle.svg?url";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button text="Large" color="#074EE8" />
        <br />
        <Button text="Large" color="#07A4E8" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert text="This is error alert box" color="#F9C8C8" icon={Frown} />
        <br />
        <Alert
          text="This is warning alert box"
          color="#F9D9C8"
          icon={Triangle}
        />
        <br />
        <Alert text="This is info alert box" color="#F9EBC8" icon={Circle} />
        <br />
        <Alert text="This is success alert box" color="#CEF7CD" icon={Check} />
      </div>
    </div>
  );
}

export default App;
