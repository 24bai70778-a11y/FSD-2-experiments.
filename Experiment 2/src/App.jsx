import { Provider } from "react-redux";
import { store } from "./app/store";
import PostComposer from "./components/PostComposer";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <PostComposer />
    </Provider>
  );
}

export default App;
