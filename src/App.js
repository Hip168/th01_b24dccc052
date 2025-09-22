import TodoList from "./TodoList";
import ColorPicker from "./ColorBox";
import CartApp from "./CartApp";
import PostApp from "./PostApp";
import QuizApp from "./QuizApp";

function App() {
  return (
    <div style={{padding: 20}}>
      <div style={{fontSize: 22, fontWeight: "bold"}}>Bài thực hành 01:</div>
      <hr />
      <TodoList />
      <hr />
      <ColorPicker />
      <hr />
      <CartApp />
      <hr />
      <PostApp />
      <hr />
      <QuizApp />
    </div>
  );
}

export default App;
