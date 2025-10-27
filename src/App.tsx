import './App.css';
import { Questionnaire } from './features/welcome-funnel';

const App = () => {
  return (
    <div className="content">
      <h1 cy-testid="home-title" className="text-2xl">
        YAZIO project - trial day
      </h1>
      <div className="mt-4 flex flex-col items-center gap-6">
        <Questionnaire />
      </div>
    </div>
  );
};

export default App;
