import "./App.css";
import { Button } from "./components/Button";
import { AlertMessage } from "./components/Alert";
import alertcircle from "./assets/Icon/alert-circle.png";
import alerttriangle from "./assets/Icon/alert-triangle.png";
import checkcircle from "./assets/Icon/check-circle.png";
import errorcircle from "./assets/Icon/error-circle.png";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 4 แบบ */}
        <Button bgColor="rgb(55, 52, 218)" />
        <Button bgColor="rgb(87, 143, 239)" />
        <Button bgColor="rgb(247, 92, 113)" />
        <Button bgColor="rgb(45, 202, 181)" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <AlertMessage 
        bgColor="rgb(255, 162, 171)"
        message="This is error alert box"
        icon={errorcircle}
        />
        <AlertMessage 
        bgColor="rgb(254, 210, 177)"
        message="This is warning alert box"
        icon={alerttriangle}
        />
        <AlertMessage 
        bgColor="rgb(251, 248, 177)"
        message="This is info alert box"
        icon={alertcircle}
        />
        <AlertMessage 
        bgColor="rgb(182, 248, 183)"
        message="This is success alert box"
        icon={checkcircle}
        />
      </div>
    </div>
  );
}

export default App;
