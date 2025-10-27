import './App.css';
import { ListForm } from './features/posts';

const App = () => {
  return (
    <div className="content">
      <h1 cy-testid="home-title" className="text-2xl">
        Template project
      </h1>
      <div>
        <ListForm />
      </div>
    </div>
  );
};

export default App;
