import { Store } from './components/redux/redux';
import Todo from './components/todo';
import { Provider } from 'react-redux';

function App() {
  return (
    <Provider store={Store}>
      <div className="App min-h-screen flex items-center justify-center bg-gray-100">
        <Todo/>
      </div>
    </Provider>
  );
}

export default App;
