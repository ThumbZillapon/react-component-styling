import "./App.css";
import Button from './components/Button';
import Alert from './components/Alert';
import Frown from './assets/alertIcons/frown.svg';
import CheckCircle from './assets/alertIcons/check-circle.svg';
import AlertTriangle from './assets/alertIcons/alert-triangle.svg';
import AlertCircle from './assets/alertIcons/alert-circle.svg';

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button color="#074EE8" text="Primary" />
        <Button color="#07A4E8" text="Secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert color="#F9C8C8" text="This is error alert box" icon={Frown} />
        <Alert color="#F9D9C8" text="This is warning alert box" icon={AlertTriangle} />
        <Alert color="#CEF7CD" text="This is success alert box" icon={CheckCircle} />
        <Alert color="#F9EBC8" text="This is info alert box" icon={AlertCircle} />
      </div>
    </div>
  );
}

export default App;
