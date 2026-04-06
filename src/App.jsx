import { useState } from "react";
import "./App.css";

function Header({ title }) {
  return <h1>{title}</h1>;
}

function Counter({ count, onIncrement, onDecrement }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>+</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
}

function UserProfile({ user }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>Age: {user.age}</p>
      <p>Email: {user.email || "Not provided"}</p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(null);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const loadUser = () => {
    setUser({
      name: "John Doe",
      age: 25,
      email: "john.doe@example.com",
    });
  };

  return (
    <div className="App">
      <Header title="React Debugging App" />

      <Counter
        count={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />

      <button onClick={loadUser}>Load User</button>

      {user && <UserProfile user={user} />}
    </div>
  );
}

export default App;
