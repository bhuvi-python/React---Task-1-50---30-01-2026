
//Mini Project - 30-12-2025
//Task - 1 Personal Bio
// import PersonalBio from "./components/personal";

// function App() {
//     return (
//         <div>
//             <PersonalBio
//                 name="Bhuvaneswari"
//                 age={25}
//                 bio="I am a passionate web developer who enjoys creating user-friendly web applications."
//             />
//         </div>
//     );
// }

// export default App;


//Task -2 -  Greeting Message
//  import Greeting from "./components/Greeting";

//  function App() 
//  {
//      return (
//         <div>
//             <Greeting name="Bhuvaneswari" />
//         </div>
//     );
//    }

//export default App;

//Task - 3 Simple Counter
//  import Counter from "./components/Counter";

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;


//Task - 4 Hobby List
// import HobbyList from "./components/HobbyList";

// function App() {
//     const myHobbies = ["Reading", "Coding", "Traveling", "Music"];

//     return (
//         <div>
//             <HobbyList hobbies={myHobbies} />
//         </div>
//     );
// }
// export default App;


// //Mini project - 2nd day 
//Task - 5 - Welcome message 
// import WelcomeMessage from "./components/WelcomeMessage";

// function App() {
//   return (
//     <div>
//       <WelcomeMessage />
//     </div>
//   );
// }

// export default App;


// task - 6 Click counter
// import ClickCounter from "./components/ClickCounter";

// function App() {
//   return (
//     <div>
//       <ClickCounter/>
//     </div>
//   );
// }

//  export default App;

// task - 7 Show and Hide Text
// import ShowHideText from "./components/ShowHideText";

// function App() {
//   return (
//     <div>
//       <h2>Show / Hide </h2>
//       <ShowHideText />
//     </div>
//   );
// }

// export default App;





// task - 8 Class Component Timer
// import React from "react";
// import Timer from "./components/Timer";

// function App() {
//   return (
//     <div>
//       <Timer />
//     </div>
//   );
// }

// export default App;


// Mini Project : 3 
// Task :9 - Student List

// import StudentList from  "./components/StudentList";

// function App() {
//   return (
//     <div>
//       <StudentList />
//     </div>
//   );
// }

// export default App;

//Task - 10 Task Manager

// import TaskManager from "./components/TaskManager";

// function App() {
//   return (
//     <div>
//       <TaskManager />
//     </div>
//   );
// }

// export default App;

//Task - 11 - Greeting Message
// import GreetingMessage from "./components/GreetingMessage";

// function App() {
//   return (
//     <div>
//       <GreetingMessage />
//     </div>
//   );
// }

// export default App;

//Task - 12 - Numberfilter
// import NumberFilter from "./components/NumberFilter";

// function App() {
//   return (
//     <div>
//       <NumberFilter />
//     </div>
//   );
// }

// export default App;

//Mini Project - 4  - 08-01-2026
//Task - 13 - Login Form
// import LoginForm from "./components/LoginForm";

// function App() {
//   return (
//     <div>
//       <LoginForm />
//     </div>
//   );
// }

// export default App;


//Task - 13 - Dynamic todo list
// import DynamicTodo from "./components/DynamicTodo";

// function App() {
//   return (
//     <div>
//       <DynamicTodo />
//     </div>
//   );
// }

// export default App;

// // Task - 14 - contact form 
//  import ContactForm from "./components/ContactForm";
 
// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
//        <ContactForm />
//       </div>
//   );
// }
// export default App;

//Task - 16 - subscription form
 
// import SubscriptionForm from "./components/SubscriptionForm";

// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
      
      
//     <SubscriptionForm />
//     </div>
//   );
// }

// export default App;

//React Router Mini Project - 09-01-2026 - Mini Project - 17 -Simple Portfolio Website
//  import React from "react";
// import { Routes, Route, Link } from "react-router-dom";
// import Phome from "./components/Phome";
// import Pabout from "./components/Pabout";
// import Pcontact from "./components/Pcontact";


// function App() 
// {
//   return (
//     <div>
//     {/* Navigation Menu */}
//       <nav
//         style={{
//           display: "flex",
//           gap: "20px",
//           marginBottom: "30px",
//           fontSize: "20px",
//         }}
//       >
//         <Link to="/">Home</Link>
//         <Link to="/about">About</Link>
//         <Link to="/contact">Contact</Link>
//       </nav>

//       {/* Page Routes */}
//       <Routes>
//         <Route path="/" element={<Phome  />} />
//         <Route path="/about" element={<Pabout />} />
//         <Route path="/contact" element={<Pcontact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;


//Mini Project - 18 - Navigation App
// import React from "react";
// import { NavLink, Routes, Route } from "react-router-dom";
// import Nhome from "./components/Nhome";
// import Nservices from "./components/Nservices";
// import Ncontact from "./components/Ncontact";

// function App() {
//   const linkStyle = ({ isActive }) => ({
//     marginRight: "20px",
//     fontSize: "22px",
//     textDecoration: isActive ? "underline" : "none",
//     color: isActive ? "red" : "purple",
//     fontWeight: isActive ? "bold" : "normal",
//   });

//   return (
//     <div style={{ fontFamily: "Poppins", padding: "20px" }}>
//       <h2>Task 2: Navigation App</h2>

//       {/* Navigation Menu */}
//       <nav style={{ marginBottom: "30px" }}>
//         <NavLink to="/" style={linkStyle}>Home</NavLink>
//         <NavLink to="/services" style={linkStyle}>Services</NavLink>
//         <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
//       </nav>

//       {/* Page Routes */}
//       <Routes>
//         <Route path="/" element={<Nhome />} />
//         <Route path="/services" element={<Nservices />} />
//         <Route path="/contact" element={<Ncontact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

//Mini Project -19 Blog App

// //Mini Project : 20 - Movie details
// import { Routes, Route } from "react-router-dom";
// import MovieList from "./components/MovieList";
// import MovieDetails from "./components/MovieDetails";
// import { useEffect, useState } from "react";

// function App() {
//   const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     // Simulating API call
//     setTimeout(() => {
//       setMovies([
//         { id: 1, title: "Jawan", year: 2023, summary: "Thrilling action movie with SRK." },
//         { id: 2, title: "KGF", year: 2022, summary: "Rise of Rocky Bhai." },
//         { id: 3, title: "RRR", year: 2022, summary: "Friendship, action, and revolution!" },
//       ]);
//     }, 500);
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Task 4: Movie Details App</h2>

//       <Routes>
//         <Route path="/" element={<MovieList movies={movies} />} />
//         <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

//Mini Project - 14-01-2026
//Task - 21 - Theme Switcher

// ThemeContext.js
// App.jsx
// import { useContext } from "react";
// import { ThemeContext, ThemeProvider } from "./components/ThemeContext";

// function Content() {
//   const { theme, toggleTheme } = useContext(ThemeContext);

//   return (
//     <>
//       <h2>Theme = {theme}</h2>
//       <button onClick={toggleTheme}>Toggle Theme</button>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <ThemeProvider>
//       <Content />
//     </ThemeProvider>
//   );
// }

//Task - 22 - User Authentication
// import { useContext } from "react";
// import { AuthProvider, AuthContext } from "./components/AuthContext";

// function Content() {
//   const { loggedIn, setLoggedIn } = useContext(AuthContext);
//   return (
//     <>
//       {loggedIn ? (
//         <>
//           <h2>Welcome! You are logged in.</h2>
//           <button onClick={() => setLoggedIn(false)}>Logout</button>
//         </>
//       ) : (
//         <>
//           <h2>Please Login</h2>
//           <button onClick={() => setLoggedIn(true)}>Login</button>
//         </>
//       )}
//     </>
//   );
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <Content />
//     </AuthProvider>
//   );
// }


//Task - 23 - Counter with Context
// import { useContext } from "react";
// import { CounterProvider, CounterContext } from "./components/CounterContext";

// function Display() {
//   const { count } = useContext(CounterContext);
//   return <h2>Count: {count}</h2>;
// }

// function Controls() {
//   const { inc } = useContext(CounterContext);
//   return <button onClick={inc}>Increment</button>;
// }

// export default function App() {
//   return (
//     <CounterProvider>
//       <Display />
//       <Controls />
//     </CounterProvider>
//   );
// }


//Task - 24 - Language Selector (English/French)
// import { useContext } from "react";
// import { LangProvider, LangContext } from "./components/LangContext";

// function Content() {
//   const { lang, setLang, texts } = useContext(LangContext);
//   return (
//     <>
//       <h2>{texts[lang]}</h2>
//       <button onClick={() => setLang("en")}>English</button>
//       <button onClick={() => setLang("fr")}>French</button>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <LangProvider>
//       <Content />
//     </LangProvider>
//   );
// }


//Mini project (1-4 - 20.1.2026)
//task - 1 useCounter Hook
// import React from "react";
// import useCounter from "./components/useCounter";

// function App() {
//   const { count, increment, decrement, reset } = useCounter(0);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Custom useCounter Hook</h1>

//       <h2>Count: {count}</h2>

//       <button onClick={increment}>Increment</button>{" "}
//       <button onClick={decrement}>Decrement</button>{" "}
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// export default App;

//Task - 2 - Create a useFetch Hook
// import React from "react";
// import useFetch from "./components/useFetch";

// function App() {
//   const { data, loading, error } = useFetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Custom useFetch Hook</h1>

//       {loading && <p>Loading data...</p>}

//       {error && <p style={{ color: "red" }}>Error: {error}</p>}

//       {data && (
//         <ul>
//           {data.map(user => (
//             <li key={user.id}>
//               {user.name} - {user.email}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default App;

//task - 3 - Create a useHover Hook
// import React from "react";
// import useHover from "./components/useHover";

// function App() {
//   const [hoverRef, isHovered] = useHover();

//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>Custom useHover Hook</h1>

//       <div
//         ref={hoverRef}
//         style={{
//           width: "200px",
//           height: "100px",
//           backgroundColor: isHovered ? "#4CAF50" : "#ddd",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           transition: "0.3s"
//         }}
//       >
//         {isHovered ? "Hovered!" : "Hover Me"}
//       </div>
//     </div>
//   );
// }

// export default App;

//task - 4 mediaquery
// import React from "react";
// import useMediaQuery from "./components/useMediaQuery";

// function App() {
//   const isMobile = useMediaQuery("(max-width: 768px)");
//   const isDesktop = useMediaQuery("(min-width: 1024px)");

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Custom useMediaQuery Hook</h1>

//       {isMobile && <h2>📱 Mobile View</h2>}
//       {isDesktop && <h2>🖥️ Desktop View</h2>}

//       {!isMobile && !isDesktop && <h2>💻 Tablet View</h2>}
//     </div>
//   );
// }

// export default App;


//Task - (1-50) - 23.01.2026
//Task - 1 - display a simple welcome message
// import React from "react";

// function App() {
//   return (
//     <div style={{ padding: "20px", textAlign: "center" }}>
//       <h1>Welcome to React</h1>
//     </div>
//   );
// }

// export default App;

//task - 2 Create a functional component and render it inside App
// 

//task - 3 Display your name using JSX.
// import React from "react";

// function App() {
//   return (
//     <div>
//       <h1>My Name is Bhuvaneswari</h1>
//     </div>
//   );
// }

// export default App;

//task - 4 Use useState to display a counter value.
// import React, { useState } from "react";

// function App() {
//   const [count] = useState(5);

//   return (
//     <div>
//       <h2>Counter Value: {count}</h2>
//     </div>
//   );
// }

// export default App;

//task - 5 Add a button to increment the counter.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </div>
//   );
// }

// export default App;

//task - 6 Add a button to decrement the counter
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(5);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count - 1)}>Decrement</button>
//     </div>
//   );
// }

// export default App;

//task - 7 .Reset the counter value using a button.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(10);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// }

// export default App;

//task - 8 Display current date and time in a component.
// import React from "react";

// function App() {
//   return (
//     <div>
//       <h2>Current Date & Time</h2>
//       <p>{new Date().toLocaleString()}</p>
//     </div>
//   );
// }

// export default App;

//task - 9 Change text color on button click using state.
// import React, { useState } from "react";

// function App() {
//   const [color, setColor] = useState("black");

//   return (
//     <div>
//       <p style={{ color }}>This text changes color</p>
//       <button onClick={() => setColor("red")}>Change Color</button>
//     </div>
//   );
// }

// export default App;

//task - 10 Toggle text visibility using a button.
// import React, { useState } from "react";

// function App() {
//   const [show, setShow] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>Toggle Text</button>
//       {show && <p>This text can be shown or hidden</p>}
//     </div>
//   );
// }

// export default App;

//task - 11 Create an input field and display entered text below.
// import React, { useState } from "react";

// function App() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <h2>Enter Text</h2>
//       <input onChange={(e) => setText(e.target.value)} />
//       <p>You entered: {text}</p>
//     </div>
//   );
// }

// export default App;

//task - 12 Convert input text to uppercase on button click.
// import React, { useState } from "react";

// function App() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <input onChange={(e) => setText(e.target.value)} />
//       <br /><br />
//       <button onClick={() => setText(text.toUpperCase())}>
//         Convert to Uppercase
//       </button>
//       <p>{text}</p>
//     </div>
//   );
// }

// export default App;

//task - 13 Create a simple login form (username & password).
// import React, { useState } from "react";

// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <div>
//       <h2>Login Form</h2>
//       <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
//       <br /><br />
//       <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
//     </div>
//   );
// }

// export default App;

//task - 14 Display form values on submit.
// import React, { useState } from "react";

// function App() {
//   const [user, setUser] = useState("");
//   const [pass, setPass] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = () => {
//     setSubmitted(true);
//   };

//   return (
//     <div>
//       <input placeholder="Username" onChange={(e) => setUser(e.target.value)} />
//       <br /><br />
//       <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />
//       <br /><br />
//       <button onClick={handleSubmit}>Submit</button>

//       {submitted && (
//         <p>Username: {user}, Password: {pass}</p>
//       )}
//     </div>
//   );
// }

// export default App;

//task - 15 Show a message conditionally based on login status.
// import React, { useState } from "react";

// function App() {
//   const [loggedIn, setLoggedIn] = useState(false);

//   return (
//     <div>
//       <button onClick={() => setLoggedIn(true)}>Login</button>
//       <button onClick={() => setLoggedIn(false)}>Logout</button>

//       {loggedIn ? <h2>Welcome User</h2> : <h2>Please Login</h2>}
//     </div>
//   );
// }

// export default App;

//task - 16 Create a list using an array and display it using map().
// import React from "react";

// function App() {
//   const fruits = ["Apple", "Banana", "Orange"];

//   return (
//     <div>
//       <h2>Fruit List</h2>
//       <ul>
//         {fruits.map((item) => (
//           <li key={item}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

//task - 17 Display index value along with list items
// import React from "react";

// function App() {
//   const fruits = ["Apple", "Banana", "Orange"];

//   return (
//     <div>
//       <ul>
//         {fruits.map((item, index) => (
//           <li key={index}>
//             {index} - {item}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

//task - 18 Render a component conditionally using if or ternary.
// import React, { useState } from "react";

// function App() {
//   const [show, setShow] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>Toggle</button>
//       {show ? <p>Component Visible</p> : <p>Component Hidden</p>}
//     </div>
//   );
// }

// export default App;

//task - 19 Create a button and disable it based on state.
// import React, { useState } from "react";

// function App() {
//   const [disabled, setDisabled] = useState(true);

//   return (
//     <div>
//       <button disabled={disabled}>Submit</button>
//       <br /><br />
//       <button onClick={() => setDisabled(false)}>
//         Enable Submit Button
//       </button>
//     </div>
//   );
// }

// export default App;

//task - 20 Display an image using React.
// import React from "react";

// function App() {
//   return (
//     <div>
//       <h2>Image in React</h2>
//       <img
//         src="https://picsum.photos/200"
//         alt="Sample"
//         width="200"
//       />
//     </div>
//   );
// }

// export default App;

//task - 21 Create a simple component with inline styling.

// import React from "react";

// function App() {
//   return (
//     <div style={{ color: "blue", fontSize: "24px", textAlign: "center" }}>
//       Inline Styled Component
//     </div>
//   );
// }

// export default App;

//task  - 22 Apply CSS class to a React component.
// import React from "react";
// import "./App.css";

// function App() {
//   return <h2 className="myText">Styled using CSS class</h2>;
// }

// export default App;

//task - 23 Pass data from parent to child using props.
// import React from "react";

// function Child(props) {
//   return <h3>Hello {props.name}</h3>;
// }

// function App() {
//   return <Child name="Bhuvaneswari" />;
// }

// export default App;

//task - 24 - Display props value inside child component.
// import React from "react";

// function Child({ message }) {
//   return <p>Message from Parent: {message}</p>;
// }

// function App() {
//   return <Child message="Welcome to React Props" />;
// }

// export default App;

//task - 25 Create multiple components and reuse them.

// import React from "react";

// function Button() {
//   return <button>Click Me</button>;
// }

// function App() {
//   return (
//     <div>
//       <Button />
//       <Button />
//       <Button />
//     </div>
//   );
// }

// export default App;

//task - 26 - Handle input change using controlled components.
// import React, { useState } from "react";

// function App() {
//   const [value, setValue] = useState("");

//   return (
//     <div>
//       <input value={value} onChange={(e) => setValue(e.target.value)} />
//       <p>Entered: {value}</p>
//     </div>
//   );
// }

// export default App;

//task - 27 -Create a form with multiple inputs using single state object.
// import React, { useState } from "react";

// function App() {
//   const [form, setForm] = useState({ name: "", email: "" });

//   return (
//     <div>
//       <input
//         placeholder="Name"
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//       />
//       <br /><br />
//       <input
//         placeholder="Email"
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <p>{form.name} - {form.email}</p>
//     </div>
//   );
// }

// export default App;

//task - 28 - Validate form fields before submission.
// import React, { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   const handleSubmit = () => {
//     if (name === "") {
//       alert("Name is required");
//     } else {
//       alert("Form Submitted");
//     }
//   };

//   return (
//     <div>
//       <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
//       <br /><br />
//       <button onClick={handleSubmit}>Submit</button>
//     </div>
//   );
// }

// export default App;

//task - 29 Display error message conditionally for empty input.
// import React, { useState } from "react";

// function App() {
//   const [text, setText] = useState("");
//   const [error, setError] = useState(false);

//   const checkInput = () => {
//     setError(text === "");
//   };

//   return (
//     <div>
//       <input onChange={(e) => setText(e.target.value)} />
//       <br /><br />
//       <button onClick={checkInput}>Check</button>
//       {error && <p style={{ color: "red" }}>Input cannot be empty</p>}
//     </div>
//   );
// }

// export default App;

//task - 30 Create a todo list with add functionality.
// import React, { useState } from "react";

// function App() {
//   const [todo, setTodo] = useState("");
//   const [list, setList] = useState([]);

//   const addTodo = () => {
//     if (todo !== "") {
//       setList([...list, todo]);
//       setTodo("");
//     }
//   };

//   return (
//     <div>
//       <h2>Todo List</h2>
//       <input
//         value={todo}
//         onChange={(e) => setTodo(e.target.value)}
//       />
//       <button onClick={addTodo}>Add</button>

//       <ul>
//         {list.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

//task - 31 -Delete an item from todo list.

// import React, { useState } from "react";

// function App() {
//   const [todo, setTodo] = useState("");
//   const [list, setList] = useState([]);

//   const addTodo = () => {
//     setList([...list, todo]);
//     setTodo("");
//   };

//   const deleteTodo = (index) => {
//     setList(list.filter((_, i) => i !== index));
//   };

//   return (
//     <div>
//       <input value={todo} onChange={e => setTodo(e.target.value)} />
//       <button onClick={addTodo}>Add</button>

//       <ul>
//         {list.map((item, index) => (
//           <li key={index}>
//             {item}
//             <button onClick={() => deleteTodo(index)}>❌</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

//task - 32 - Mark todo item as completed.
// import React, { useState } from "react";

// function App() {
//   const [todos, setTodos] = useState([
//     { text: "Learn React", done: false }
//   ]);

//   const toggleTodo = (index) => {
//     setTodos(
//       todos.map((t, i) =>
//         i === index ? { ...t, done: !t.done } : t
//       )
//     );
//   };

//   return (
//     <ul>
//       {todos.map((t, i) => (
//         <li
//           key={i}
//           onClick={() => toggleTodo(i)}
//           style={{ textDecoration: t.done ? "line-through" : "none" }}
//         >
//           {t.text}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default App;

//task - 33 Filter completed and pending todos.
// import React, { useState } from "react";

// function App() {
//   const [todos] = useState([
//     { text: "Task 1", done: true },
//     { text: "Task 2", done: false }
//   ]);

//   return (
//     <div>
//       <h3>Completed</h3>
//       {todos.filter(t => t.done).map((t, i) => <p key={i}>{t.text}</p>)}

//       <h3>Pending</h3>
//       {todos.filter(t => !t.done).map((t, i) => <p key={i}>{t.text}</p>)}
//     </div>
//   );
// }

// export default App;

//task - 34 - Use useEffect to log message on component mount.
// import React, { useEffect } from "react";

// function App() {
//   useEffect(() => {
//     console.log("Component Mounted");
//   }, []);

//   return <h2>Check Console</h2>;
// }

// export default App;

//task - 35 - Use useEffect to update document title dynamically
// import React, { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = `Count ${count}`;
//   }, [count]);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </div>
//   );
// }

// export default App;

//task - 36 Fetch data from a public API and display it.
// import React, { useEffect, useState } from "react";

// function App() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then(res => res.json())
//       .then(result => setData(result));
//   }, []);

//   return (
//     <ul>
//       {data.slice(0, 5).map(post => (
//         <li key={post.id}>{post.title}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;

//task - 37 Display loading message while fetching data.
// import React, { useEffect, useState } from "react";

// function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setTimeout(() => setLoading(false), 2000);
//   }, []);

//   return loading ? <h2>Loading...</h2> : <h2>Data Loaded</h2>;
// }

// export default App;

//task - 38 Handle API error and display error message.
// import React, { useEffect, useState } from "react";

// function App() {
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://wrongapi.com")
//       .then(res => res.json())
//       .catch(() => setError("Failed to fetch data"));
//   }, []);

//   return <h2>{error}</h2>;
// }

// export default App;

//task - 39 - Render list of users from API response.
// import React, { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(res => res.json())
//       .then(data => setUsers(data));
//   }, []);

//   return (
//     <ul>
//       {users.map(user => (
//         <li key={user.id}>{user.name}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;

//task - 40 - Create a reusable card component.
// import React from "react";

// function Card({ title, content }) {
//   return (
//     <div style={{ border: "1px solid #ccc", padding: 10 }}>
//       <h3>{title}</h3>
//       <p>{content}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <Card title="React" content="Reusable Component" />
//       <Card title="Hooks" content="useState & useEffect" />
//     </div>
//   );
// }

// export default App;

//task - 41 Pass function from parent to child component.
// import React from "react";

// function Child({ greet }) {
//   return <button onClick={greet}>Click Me</button>;
// }

// function App() {
//   const sayHello = () => {
//     alert("Hello from Parent!");
//   };

//   return <Child greet={sayHello} />;
// }

// export default App;

//task - 42 - Update parent state from child component.
// import React, { useState } from "react";

// function Child({ update }) {
//   return <button onClick={() => update("Updated by Child")}>Update</button>;
// }

// function App() {
//   const [message, setMessage] = useState("Initial Value");

//   return (
//     <div>
//       <h2>{message}</h2>
//       <Child update={setMessage} />
//     </div>
//   );
// }

// export default App;

// //task - 43 - Create a simple search filter for a list.
// import React, { useState } from "react";

// function App() {
//   const items = ["Apple", "Banana", "Orange", "Mango"];
//   const [search, setSearch] = useState("");

//   return (
//     <div>
//       <input
//         placeholder="Search"
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <ul>
//         {items
//           .filter(item =>
//             item.toLowerCase().includes(search.toLowerCase())
//           )
//           .map(item => (
//             <li key={item}>{item}</li>
//           ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

//task - 44 Use key properly while rendering lists.
// import React from "react";

// function App() {
//   const users = [
//     { id: 1, name: "A" },
//     { id: 2, name: "B" },
//     { id: 3, name: "C" }
//   ];

//   return (
//     <ul>
//       {users.map(user => (
//         <li key={user.id}>{user.name}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;

//task - 45 - Show or hide modal component.
// import React, { useState } from "react";

// function App() {
//   const [show, setShow] = useState(false);

//   return (
//     <div>
//       <button onClick={() => setShow(true)}>Open Modal</button>

//       {show && (
//         <div style={{ border: "1px solid black", padding: 20 }}>
//           <p>This is a modal</p>
//           <button onClick={() => setShow(false)}>Close</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

//task - 46 - .Create tabs using React state.
// import React, { useState } from "react";

// function App() {
//   const [tab, setTab] = useState("home");

//   return (
//     <div>
//       <button onClick={() => setTab("home")}>Home</button>
//       <button onClick={() => setTab("about")}>About</button>

//       {tab === "home" && <p>Home Content</p>}
//       {tab === "about" && <p>About Content</p>}
//     </div>
//   );
// }

// export default App;

//task - 47 - Implement simple pagination logic.
// import React, { useState } from "react";

// function App() {
//   const items = [1,2,3,4,5,6,7,8];
//   const [page, setPage] = useState(1);
//   const perPage = 3;

//   const start = (page - 1) * perPage;
//   const current = items.slice(start, start + perPage);

//   return (
//     <div>
//       {current.map(i => <p key={i}>{i}</p>)}
//       <button onClick={() => setPage(page - 1)} disabled={page === 1}>
//         Prev
//       </button>
//       <button onClick={() => setPage(page + 1)} disabled={start + perPage >= items.length}>
//         Next
//       </button>
//     </div>
//   );
// }

// export default App;

//task - 48 - Use useRef to focus an input field.
// import React, { useRef } from "react";

// function App() {
//   const inputRef = useRef();

//   return (
//     <div>
//       <input ref={inputRef} />
//       <button onClick={() => inputRef.current.focus()}>
//         Focus Input
//       </button>
//     </div>
//   );
// }

// export default App;

//task - 49 - Prevent unnecessary re-render using proper state updates.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount(prev => prev + 1);
//   };

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={increment}>Increment</button>
//     </div>
//   );
// }

// export default App;

//task - 50 Split a large component into smaller reusable components.
// import React from "react";

// function Header() {
//   return <h2>Header Component</h2>;
// }

// function Content() {
//   return <p>Content Component</p>;
// }

// function Footer() {
//   return <h4>Footer Component</h4>;
// }

// function App() {
//   return (
//     <div>
//       <Header />
//       <Content />
//       <Footer />
//     </div>
//   );
// }

// export default App;


//Task (1-50) - 24-01-2026 
//Task - 1-10
//   import React, { useState } from "react";
// import profileImg from "./components/images/profile.png";

// function App() {
//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>React Tasks (1–10)</h1>

//       <Task1 />
//       <Task2 />
//       <Task3 />
//       <Task4 />
//       <Task5 />
//       <Task6 />
//       <Task7 />
//       <Task8 />
//       <Task9 />
//       <Task10 />
//     </div>
//   );
// }

// /* 1. Welcome Message */
// function Task1() {
//   return (
//     <section>
//       <h2>1. Welcome Message</h2>
//       <h3>Welcome to React!</h3>
//     </section>
//   );
// }

// /* 2. Profile Card (with local image) */
// function Task2() {
//   return (
//     <section>
//       <h2>2. Profile Card</h2>

//       <img
//         src={profileImg}
//         alt="Profile"
//         style={{ width: "120px", display: "block", marginBottom: "10px" }}
//       />

//       <p><strong>Name:</strong> John Doe</p>
//       <p><strong>Role:</strong> Frontend Developer</p>
//     </section>
//   );
// }

// /* 3. Counter App */
// function Task3() {
//   const [count, setCount] = useState(0);

//   return (
//     <section>
//       <h2>3. Counter App</h2>

//       <button onClick={() => setCount(count - 1)}>-</button>
//       <span style={{ margin: "0 10px" }}>{count}</span>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </section>
//   );
// }

// /* 4. Today’s Date */
// function Task4() {
//   const today = new Date().toDateString();

//   return (
//     <section>
//       <h2>4. Today’s Date</h2>
//       <p>{today}</p>
//     </section>
//   );
// }

// /* 5. Toggle ON / OFF */
// function Task5() {
//   const [isOn, setIsOn] = useState(false);

//   return (
//     <section>
//       <h2>5. Toggle Button</h2>

//       <button onClick={() => setIsOn(!isOn)}>
//         {isOn ? "ON" : "OFF"}
//       </button>
//     </section>
//   );
// }

// /* 6. Input Field Display */
// function Task6() {
//   const [text, setText] = useState("");

//   return (
//     <section>
//       <h2>6. Input Display</h2>

//       <input
//         type="text"
//         placeholder="Type something..."
//         onChange={(e) => setText(e.target.value)}
//       />

//       <p>You typed: {text}</p>
//     </section>
//   );
// }

// /* 7. Color Switcher */
// function Task7() {
//   const [color, setColor] = useState("black");

//   return (
//     <section>
//       <h2>7. Color Switcher</h2>

//       <p style={{ color }}>This text changes color</p>

//       <button onClick={() => setColor("red")}>Red</button>
//       <button onClick={() => setColor("green")}>Green</button>
//       <button onClick={() => setColor("blue")}>Blue</button>
//     </section>
//   );
// }

// /* 8. Fruits List using map() */
// function Task8() {
//   const fruits = ["Apple", "Banana", "Mango", "Orange"];

//   return (
//     <section>
//       <h2>8. Fruits List</h2>

//       <ul>
//         {fruits.map((fruit, index) => (
//           <li key={index}>{fruit}</li>
//         ))}
//       </ul>
//     </section>
//   );
// }

// /* 9. Conditional Rendering */
// function Task9() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   return (
//     <section>
//       <h2>9. Conditional Rendering</h2>

//       <p>{isLoggedIn ? "Welcome User" : "Please Login"}</p>

//       <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
//         Toggle Login
//       </button>
//     </section>
//   );
// }

// /* 10. Click Counter */
// function Task10() {
//   const [clicks, setClicks] = useState(0);

//   return (
//     <section>
//       <h2>10. Click Counter</h2>

//       <button onClick={() => setClicks(clicks + 1)}>
//         Click Me
//       </button>

//       <p>Total Clicks: {clicks}</p>
//     </section>
//   );
// }

// export default App;

//Task - 11-20
// import React, { useState, useEffect } from "react";

// function App() {
//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <Header />

//       <h1>React Tasks (11–20)</h1>

//       <Task11 />
//       <Task12 />
//       <Task13 />
//       <Task14 />
//       <Task15 />
//       <Task16 />
//       <Task17 />
//       <Task18 />
//       <Task19 />
//       <Task20 />

//       <Footer />
//     </div>
//   );
// }

// /* 11. Reusable Button Component */
// function CustomButton({ text, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       style={{ margin: "5px", padding: "8px 15px" }}
//     >
//       {text}
//     </button>
//   );
// }

// function Task11() {
//   return (
//     <section>
//       <h2>11. Reusable Button Component</h2>
//       <CustomButton text="Button 1" onClick={() => alert("Button 1")} />
//       <CustomButton text="Button 2" onClick={() => alert("Button 2")} />
//       <CustomButton text="Button 3" onClick={() => alert("Button 3")} />
//     </section>
//   );
// }

// /* 12. Checkbox Warning */
// function Task12() {
//   const [checked, setChecked] = useState(false);

//   return (
//     <section>
//       <h2>12. Checkbox Warning</h2>

//       <input
//         type="checkbox"
//         onChange={(e) => setChecked(e.target.checked)}
//       />{" "}
//       Accept Terms

//       {checked && <p style={{ color: "red" }}>⚠️ Warning: You accepted!</p>}
//     </section>
//   );
// }

// /* 13. User Age Update */
// function Task13() {
//   const [age, setAge] = useState(20);

//   return (
//     <section>
//       <h2>13. Update User Age</h2>
//       <p>Age: {age}</p>
//       <button onClick={() => setAge(age + 1)}>Increase Age</button>
//     </section>
//   );
// }

// /* 14. Like Button */
// function Task14() {
//   const [likes, setLikes] = useState(0);

//   return (
//     <section>
//       <h2>14. Like Button</h2>
//       <button onClick={() => setLikes(likes + 1)}>👍 Like</button>
//       <p>Total Likes: {likes}</p>
//     </section>
//   );
// }

// /* 15. Header & Footer reused */
// function Header() {
//   return (
//     <header style={{ background: "#2196f3", color: "white", padding: "10px" }}>
//       <h2>My React App</h2>
//     </header>
//   );
// }

// function Footer() {
//   return (
//     <footer style={{ background: "#eee", padding: "10px", marginTop: "20px" }}>
//       <p>© 2026 React App</p>
//     </footer>
//   );
// }

// function Task15() {
//   return (
//     <section>
//       <h2>15. Header & Footer Component</h2>
//       <p>Header and Footer are reused in App.js</p>
//     </section>
//   );
// }

// /* 16. Conditional Image */
// function Task16() {
//   const [show, setShow] = useState(false);

//   return (
//     <section>
//       <h2>16. Conditional Image</h2>

//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide" : "Show"} Image
//       </button>

//       {show && (
//         <img
//           src={profileImg}
//           alt="sample"
//           style={{ display: "block", marginTop: "10px" }}
//         />
//       )}
//     </section>
//   );
// }

// /* 17. Greeting Based on Time */
// function Task17() {
//   const hour = new Date().getHours();
//   const greeting = hour < 12 ? "Good Morning" : "Good Evening";

//   return (
//     <section>
//       <h2>17. Greeting App</h2>
//       <p>{greeting}</p>
//     </section>
//   );
// }

// /* 18. Student List */
// function Task18() {
//   const students = ["Anu", "Bala", "Kiran", "Meena"];

//   return (
//     <section>
//       <h2>18. Student List</h2>
//       <ul>
//         {students.map((s, index) => (
//           <li key={index}>{s}</li>
//         ))}
//       </ul>
//     </section>
//   );
// }

// /* 19. Loading Text */
// function Task19() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setTimeout(() => setLoading(false), 2000);
//   }, []);

//   return (
//     <section>
//       <h2>19. Loading Component</h2>
//       <p>{loading ? "Loading..." : "Data Loaded Successfully!"}</p>
//     </section>
//   );
// }

// /* 20. Simple Calculator */
// function Task20() {
//   const [num1, setNum1] = useState("");
//   const [num2, setNum2] = useState("");
//   const [result, setResult] = useState(0);

//   return (
//     <section>
//       <h2>20. Simple Calculator</h2>

//       <input
//         type="number"
//         placeholder="Number 1"
//         onChange={(e) => setNum1(e.target.value)}
//       />
//       <br /><br />

//       <input
//         type="number"
//         placeholder="Number 2"
//         onChange={(e) => setNum2(e.target.value)}
//       />
//       <br /><br />

//       <button onClick={() => setResult(Number(num1) + Number(num2))}>
//         Add
//       </button>

//       <p>Result: {result}</p>
//     </section>
//   );
// }

// export default App;

//task - 21-30
// import React, { useState, useEffect, useRef } from "react";

// function App() {
//   return (
//     <div style={{ padding: 20, fontFamily: "Arial" }}>
//       <h1>React Tasks (21–50)</h1>

//       <Task21 />
//       <Task22 />
//       <Task23 />
//       <Task24 />
//       <Task25 />
//       <Task26 />
//       <Task27 />
//       <Task28 />
//       <Task29 />
//       <Task30 />
//       <Task31 />
//       <Task32 />
//       <Task33 />
//       <Task34 />
//       <Task35 />
//       <Task36 />
//       <Task37 />
//       <Task38 />
//       <Task39 />
       
//     </div>
//   );
// }

// /* 21. Todo App */
// function Task21() {
//   const [todos, setTodos] = useState([]);
//   const [text, setText] = useState("");

//   return (
//     <section>
//       <h2>21. Todo App</h2>
//       <input onChange={(e) => setText(e.target.value)} />
//       <button onClick={() => setTodos([...todos, text])}>Add</button>
//       <ul>
//         {todos.map((t, i) => (
//           <li key={i}>
//             {t} <button onClick={() => setTodos(todos.filter((_, x) => x !== i))}>X</button>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// }

// /* 22. Form Submit */
// function Task22() {
//   const [data, setData] = useState({ name: "", email: "" });

//   return (
//     <section>
//       <h2>22. Form Submit</h2>
//       <input placeholder="Name" onChange={(e) => setData({ ...data, name: e.target.value })} />
//       <input placeholder="Email" onChange={(e) => setData({ ...data, email: e.target.value })} />
//       <p>{data.name} {data.email}</p>
//     </section>
//   );
// }

// /* 23. Password Toggle */
// function Task23() {
//   const [show, setShow] = useState(false);
//   return (
//     <section>
//       <h2>23. Password Toggle</h2>
//       <input type={show ? "text" : "password"} />
//       <button onClick={() => setShow(!show)}>Show/Hide</button>
//     </section>
//   );
// }

// /* 24. Search Filter */
// function Task24() {
//   const items = ["Apple", "Banana", "Mango"];
//   const [q, setQ] = useState("");

//   return (
//     <section>
//       <h2>24. Search Filter</h2>
//       <input onChange={(e) => setQ(e.target.value)} />
//       <ul>
//         {items.filter(i => i.toLowerCase().includes(q.toLowerCase())).map((i, idx) => (
//           <li key={idx}>{i}</li>
//         ))}
//       </ul>
//     </section>
//   );
// }

// /* 25. Character Counter */
// function Task25() {
//   const [text, setText] = useState("");
//   return (
//     <section>
//       <h2>25. Character Counter</h2>
//       <textarea onChange={(e) => setText(e.target.value)} />
//       <p>Count: {text.length}</p>
//     </section>
//   );
// }

// /* 26. Login Validation */
// function Task26() {
//   const [user, setUser] = useState("");
//   const [pass, setPass] = useState("");
//   return (
//     <section>
//       <h2>26. Login Form</h2>
//       <input placeholder="User" onChange={(e) => setUser(e.target.value)} />
//       <input type="password" onChange={(e) => setPass(e.target.value)} />
//       <p>{user && pass ? "Valid" : "Fill all fields"}</p>
//     </section>
//   );
// }

// /* 27. Theme Toggle */
// function Task27() {
//   const [dark, setDark] = useState(false);
//   return (
//     <section style={{ background: dark ? "#333" : "#eee", color: dark ? "#fff" : "#000" }}>
//       <h2>27. Theme Toggle</h2>
//       <button onClick={() => setDark(!dark)}>Toggle</button>
//     </section>
//   );
// }

// /* 28. Dropdown */
// function Task28() {
//   const [val, setVal] = useState("");
//   return (
//     <section>
//       <h2>28. Dropdown</h2>
//       <select onChange={(e) => setVal(e.target.value)}>
//         <option>India</option>
//         <option>USA</option>
//       </select>
//       <p>{val}</p>
//     </section>
//   );
// }

// /* 29. Mark Completed */
// function Task29() {
//   const [done, setDone] = useState(false);
//   return (
//     <section>
//       <h2>29. Mark Completed</h2>
//       <p style={{ textDecoration: done ? "line-through" : "" }}>Task</p>
//       <button onClick={() => setDone(!done)}>Toggle</button>
//     </section>
//   );
// }

// /* 30. Tabs */
// function Task30() {
//   const [tab, setTab] = useState("A");
//   return (
//     <section>
//       <h2>30. Tabs</h2>
//       <button onClick={() => setTab("A")}>Tab A</button>
//       <button onClick={() => setTab("B")}>Tab B</button>
//       <p>{tab}</p>
//     </section>
//   );
// }

// /* 31. Modal */
// function Task31() {
//   const [open, setOpen] = useState(false);
//   return (
//     <section>
//       <h2>31. Modal</h2>
//       <button onClick={() => setOpen(true)}>Open</button>
//       {open && <div><p>Modal</p><button onClick={() => setOpen(false)}>Close</button></div>}
//     </section>
//   );
// }

// /* 32. Star Rating */
// function Task32() {
//   const [rate, setRate] = useState(0);
//   return (
//     <section>
//       <h2>32. Star Rating</h2>
//       {[1,2,3,4,5].map(n => (
//         <span key={n} onClick={() => setRate(n)}>⭐</span>
//       ))}
//       <p>{rate}</p>
//     </section>
//   );
// }

// /* 33. Reset Form */
// function Task33() {
//   const [val, setVal] = useState("");
//   return (
//     <section>
//       <h2>33. Reset Form</h2>
//       <input value={val} onChange={(e) => setVal(e.target.value)} />
//       <button onClick={() => setVal("")}>Reset</button>
//     </section>
//   );
// }

// /* 34. Reusable Card */
// function Card({ title }) {
//   return <div style={{ border: "1px solid", padding: 10 }}>{title}</div>;
// }
// function Task34() {
//   return (
//     <section>
//       <h2>34. Card</h2>
//       <Card title="Card One" />
//     </section>
//   );
// }

// /* 35. Image Gallery */
// function Task35() {
//   const imgs = ["https://via.placeholder.com/100", "https://via.placeholder.com/120"];
//   const [i, setI] = useState(0);
//   return (
//     <section>
//       <h2>35. Image Gallery</h2>
//       <img src={imgs[i]} alt="" />
//       <button onClick={() => setI((i+1)%imgs.length)}>Next</button>
//     </section>
//   );
// }

// /* 36. Re-render Count */
// function Task36() {
//   const renders = useRef(0);
//   renders.current++;
//   return (
//     <section>
//       <h2>36. Re-render Count</h2>
//       <p>{renders.current}</p>
//     </section>
//   );
// }

// /* 37. Notification */
// function Task37() {
//   const [msg, setMsg] = useState(false);
//   useEffect(() => {
//     if (msg) setTimeout(() => setMsg(false), 3000);
//   }, [msg]);
//   return (
//     <section>
//       <h2>37. Notification</h2>
//       <button onClick={() => setMsg(true)}>Show</button>
//       {msg && <p>Notification</p>}
//     </section>
//   );
// }

// /* 38. Disable Submit */
// function Task38() {
//   const [a, setA] = useState("");
//   const [b, setB] = useState("");
//   return (
//     <section>
//       <h2>38. Disable Submit</h2>
//       <input onChange={(e) => setA(e.target.value)} />
//       <input onChange={(e) => setB(e.target.value)} />
//       <button disabled={!a || !b}>Submit</button>
//     </section>
//   );
// }

// /* 39. Accordion */
// function Task39() {
//   const [open, setOpen] = useState(false);
//   return (
//     <section>
//       <h2>39. Accordion</h2>
//       <button onClick={() => setOpen(!open)}>Toggle</button>
//       {open && <p>Answer</p>}
//     </section>
//   );
// }

// /* 40. Dropdown Close */
// function Task40() {
//   const [open, setOpen] = useState(false);
//   return (
//     <section>
//       <h2>40. Dropdown</h2>
//       <button onClick={() => setOpen(!open)}>Menu</button>
//       {open && <div onClick={() => setOpen(false)}>Item</div>}
//     </section>
//   );
// }

 

// export default App;

//task - 41-50
// import React, { useState, useEffect } from "react";

// function App() {
//   return (
//     <div style={{ padding: 20, fontFamily: "Arial" }}>
//       <h1>React Tasks (41–50)</h1>

//       <Task41 />
//       <Task42 />
//       <Task43 />
//       <Task44 />
//       <Task45 />
//       <Task46 />
//       <Task47 />
//       <Task48 />
//       <Task49 />
//       <Task50 />
//     </div>
//   );
// }

// /* 41. Notes App (Add & Delete) */
// function Task41() {
//   const [notes, setNotes] = useState([]);
//   const [text, setText] = useState("");

//   return (
//     <section>
//       <h2>41. Notes App</h2>
//       <input onChange={(e) => setText(e.target.value)} />
//       <button onClick={() => setNotes([...notes, text])}>Add</button>
//       <ul>
//         {notes.map((n, i) => (
//           <li key={i}>
//             {n} <button onClick={() => setNotes(notes.filter((_, x) => x !== i))}>X</button>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// }

// /* 42. Shopping Cart UI */
// function Task42() {
//   const [count, setCount] = useState(0);

//   return (
//     <section>
//       <h2>42. Shopping Cart</h2>
//       <button onClick={() => setCount(count + 1)}>Add Item</button>
//       <button onClick={() => setCount(count - 1)} disabled={count === 0}>
//         Remove Item
//       </button>
//       <p>Items in cart: {count}</p>
//     </section>
//   );
// }

// /* 43. BMI Calculator */
// function Task43() {
//   const [w, setW] = useState("");
//   const [h, setH] = useState("");
//   const bmi = w && h ? (w / (h * h)).toFixed(2) : "";

//   return (
//     <section>
//       <h2>43. BMI Calculator</h2>
//       <input placeholder="Weight (kg)" onChange={(e) => setW(e.target.value)} />
//       <input placeholder="Height (m)" onChange={(e) => setH(e.target.value)} />
//       <p>BMI: {bmi}</p>
//     </section>
//   );
// }

// /* 44. Weather UI Layout */
// function Task44() {
//   return (
//     <section>
//       <h2>44. Weather UI</h2>
//       <div style={{ border: "1px solid", padding: 10, width: 200 }}>
//         <h3>City: Chennai</h3>
//         <p>Temperature: 32°C</p>
//         <p>Condition: Sunny</p>
//       </div>
//     </section>
//   );
// }

// /* 45. Timer App */
// function Task45() {
//   const [time, setTime] = useState(0);
//   const [run, setRun] = useState(false);

//   useEffect(() => {
//     if (!run) return;
//     const id = setInterval(() => setTime((t) => t + 1), 1000);
//     return () => clearInterval(id);
//   }, [run]);

//   return (
//     <section>
//       <h2>45. Timer App</h2>
//       <p>Time: {time}s</p>
//       <button onClick={() => setRun(true)}>Start</button>
//       <button onClick={() => setRun(false)}>Stop</button>
//     </section>
//   );
// }

// /* 46. Form Wizard (2 Steps) */
// function Task46() {
//   const [step, setStep] = useState(1);

//   return (
//     <section>
//       <h2>46. Form Wizard</h2>
//       {step === 1 && <p>Step 1: Enter Name</p>}
//       {step === 2 && <p>Step 2: Enter Email</p>}

//       <button disabled={step === 1} onClick={() => setStep(step - 1)}>
//         Back
//       </button>
//       <button disabled={step === 2} onClick={() => setStep(step + 1)}>
//         Next
//       </button>
//     </section>
//   );
// }

// /* 47. Feedback Form (Emoji) */
// function Task47() {
//   const [feedback, setFeedback] = useState("");

//   return (
//     <section>
//       <h2>47. Feedback Form</h2>
//       <span onClick={() => setFeedback("😊")} style={{ fontSize: 30 }}>😊</span>
//       <span onClick={() => setFeedback("😐")} style={{ fontSize: 30 }}>😐</span>
//       <span onClick={() => setFeedback("😞")} style={{ fontSize: 30 }}>😞</span>
//       <p>Selected: {feedback}</p>
//     </section>
//   );
// }

// /* 48. Dashboard Cards */
// function Task48() {
//   return (
//     <section>
//       <h2>48. Dashboard</h2>
//       <div style={{ display: "flex", gap: 10 }}>
//         <Card title="Users" value="120" />
//         <Card title="Sales" value="₹5000" />
//         <Card title="Orders" value="32" />
//       </div>
//     </section>
//   );
// }

// function Card({ title, value }) {
//   return (
//     <div style={{ border: "1px solid", padding: 10, width: 100 }}>
//       <h4>{title}</h4>
//       <p>{value}</p>
//     </div>
//   );
// }

// /* 49. Quiz App */
// function Task49() {
//   const [score, setScore] = useState(0);
//   const [answered, setAnswered] = useState(false);

//   function check(ans) {
//     if (answered) return;
//     if (ans === "Delhi") setScore(1);
//     setAnswered(true);
//   }

//   return (
//     <section>
//       <h2>49. Quiz App</h2>
//       <p>Capital of India?</p>
//       <button onClick={() => check("Delhi")}>Delhi</button>
//       <button onClick={() => check("Mumbai")}>Mumbai</button>
//       <p>Score: {score}</p>
//     </section>
//   );
// }

// /* 50. Reusable Layout (Sidebar + Content) */
// function Task50() {
//   return (
//     <section>
//       <h2>50. Layout Component</h2>
//       <div style={{ display: "flex" }}>
//         <aside style={{ width: 150, background: "#ddd", padding: 10 }}>
//           Sidebar
//         </aside>
//         <main style={{ flex: 1, padding: 10 }}>
//           Main Content
//         </main>
//       </div>
//     </section>
//   );
// }

// export default App;


//task - (1-50) - 27-01-2026
// import React, { useState } from "react";

// function App() {
//   const [text, setText] = useState("Hello");
//   const [showText, setShowText] = useState(true);
//   const [number, setNumber] = useState(0);

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>

//       {/* 1. Display "Hello React" */}
//       <h1>Hello React</h1>

//       {/* 2. Functional component message */}
//       <p>This is a functional component</p>

//       {/* 3. Display name */}
//       <h2>My Name is Bhuvaneswari</h2>

//       {/* 4. Display today's date */}
//       <p>Today is: {new Date().toDateString()}</p>

//       {/* 5. Button with text below */}
//       <button>Click Me</button>
//       <p>This text is below the button</p>

//       <hr />

//       {/* 6. Change text on button click */}
//       <p>{text}</p>
//       <button onClick={() => setText("Text Changed!")}>
//         Change Text
//       </button>

//       <hr />

//       {/* 7. Show and hide text */}
//       <button onClick={() => setShowText(!showText)}>
//         Show / Hide Text
//       </button>
//       {showText && <p>This text can be shown or hidden</p>}

//       <hr />

//       {/* 8. Display a number using useState */}
//       <h3>Number: {number}</h3>

//       {/* 9. Increase the number */}
//       <button onClick={() => setNumber(number + 1)}>
//         Increase
//       </button>

//       {/* 10. Decrease the number */}
//       <button onClick={() => setNumber(number - 1)}>
//         Decrease
//       </button>

//     </div>
//   );
// }

// export default App;

//task (11-20)
// import React, { useState } from "react";

// function App() {
//   // 11
//   const [count, setCount] = useState(5);

//   // 12–16
//   const [text, setText] = useState("");

//   // 20
//   const [showMessage, setShowMessage] = useState(false);

//   // 17–19
//   const fruits = ["Apple", "Banana", "Orange", "Mango"];

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>

//       {/* 11. Reset the number to zero */}
//       <section>
//         <h3>11. Reset Number</h3>
//         <p>Count: {count}</p>
//         <button onClick={() => setCount(0)}>Reset to Zero</button>
//       </section>

//       <hr />

//       {/* 12. Display an input field */}
//       <section>
//         <h3>12. Input Field</h3>
//         <input
//           type="text"
//           placeholder="Enter text"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />
//       </section>

//       <hr />

//       {/* 13. Show entered input value */}
//       <section>
//         <h3>13. Display Input Value</h3>
//         <p>Entered Value: {text}</p>
//       </section>

//       <hr />

//       {/* 14. Clear input value */}
//       <section>
//         <h3>14. Clear Input</h3>
//         <button onClick={() => setText("")}>Clear</button>
//       </section>

//       <hr />

//       {/* 15. Convert input text to uppercase */}
//       <section>
//         <h3>15. Uppercase Text</h3>
//         <button onClick={() => setText(text.toUpperCase())}>
//           Convert to Uppercase
//         </button>
//       </section>

//       <hr />

//       {/* 16. Convert input text to lowercase */}
//       <section>
//         <h3>16. Lowercase Text</h3>
//         <button onClick={() => setText(text.toLowerCase())}>
//           Convert to Lowercase
//         </button>
//       </section>

//       <hr />

//       {/* 17. Display a list of fruits */}
//       <section>
//         <h3>17. Fruit List</h3>
//         <ul>
//           {fruits.map((fruit, index) => (
//             <li key={index}>{fruit}</li>
//           ))}
//         </ul>
//       </section>

//       <hr />

//       {/* 18. Display list items using map() */}
//       <section>
//         <h3>18. Fruits using map()</h3>
//         {fruits.map((fruit, index) => (
//           <p key={index}>{fruit}</p>
//         ))}
//       </section>

//       <hr />

//       {/* 19. Show index number with list items */}
//       <section>
//         <h3>19. Fruits with Index</h3>
//         <ul>
//           {fruits.map((fruit, index) => (
//             <li key={index}>
//               {index + 1}. {fruit}
//             </li>
//           ))}
//         </ul>
//       </section>

//       <hr />

//       {/* 20. Conditionally show a message using state */}
//       <section>
//         <h3>20. Conditional Message</h3>
//         <button onClick={() => setShowMessage(!showMessage)}>
//           Show / Hide Message
//         </button>
//         {showMessage && <p>This message is conditionally displayed</p>}
//       </section>

//     </div>
//   );
// }

// export default App;

//task(21-30)
// import React, { useState } from "react";
// //task-24
// import profile from "./components/images/profile.png";

// function ChildComponent(props) {
//   return (
//     <div style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
//       <h4>Child Component</h4>
//       <p>Received Prop Value: {props.message}</p>
//     </div>
//   );
// }

// function SecondComponent() {
//   return <h4>This is the Second Component</h4>;
// }

// function App() {
//   // 21. Change background color
//   const [bgColor, setBgColor] = useState("white");

//   // 22 & 23. Disable / Enable button
//   const [disabled, setDisabled] = useState(false);

//   // 25. Show / Hide image
//   const [showImage, setShowImage] = useState(true);

//   // 26 & 27. Login form
//   const [username, setUsername] = useState("");
//   const [submittedName, setSubmittedName] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmittedName(username);
//   };

//   return (
//     <div style={{ padding: "20px", backgroundColor: bgColor }}>
//       <h2>React Programs 21 - 30</h2>

//       {/* 21. Change background color */}
//       <button onClick={() => setBgColor("lightblue")}>
//         Change Background Color
//       </button>

//       <hr />

//       {/* 22. Disable button */}
//       <button disabled={disabled} onClick={() => setDisabled(true)}>
//         Disable Me
//       </button>

//       {/* 23. Enable button */}
//       <button onClick={() => setDisabled(false)}>
//         Enable Button
//       </button>

//       <hr />

//       {/* 24. Display an image */}
//       <h3>Image Display</h3>
//       {showImage && (
//         <img
//           src={profile}
//           alt="Sample"
//           width="150"
//         />
//       )}

//       {/* 25. Show / Hide image */}
//       <br />
//       <button onClick={() => setShowImage(!showImage)}>
//         Show / Hide Image
//       </button>

//       <hr />

//       {/* 26. Simple login form */}
//       <h3>Login Form</h3>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Enter username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />
//         <button type="submit">Submit</button>
//       </form>

//       {/* 27. Display username after submit */}
//       {submittedName && <p>Welcome, {submittedName}!</p>}

//       <hr />

//       {/* 28. Two components */}
//       <h3>Multiple Components</h3>
//       <SecondComponent />

//       {/* 29 & 30. Pass and display props */}
//       <ChildComponent message="Hello from Parent Component!" />
//     </div>
//   );
// }

// export default App;
//task(31-40)
// import React, { useState } from "react";
// import "./App.css";
// function App() {
//   // 31
//   const [textColor, setTextColor] = useState("blue");

//   // 33–35
//   const [count, setCount] = useState(0);
//   const [toggleText, setToggleText] = useState(true);

//   // 36–37
//   const [checked, setChecked] = useState(false);

//   // 38
//   const [selected, setSelected] = useState("");

//   // 39
//   const [heading, setHeading] = useState("Original Heading");

//   // 40
//   const [show, setShow] = useState(true);

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>

//       {/* 31. Change text color using inline style */}
//       <section>
//         <h3>31. Inline Style (Text Color)</h3>
//         <p style={{ color: textColor }}>This text changes color</p>
//         <button onClick={() => setTextColor("red")}>Red</button>
//         <button onClick={() => setTextColor("green")}>Green</button>
//       </section>

//       <hr />

//       {/* 32. Apply a CSS class to a component */}
//       <section>
//         <h3>32. CSS Class</h3>
//         <p className="highlight">This text uses a CSS class</p>
//       </section>

//       <hr />

//       {/* 33. Counter using single button */}
//       <section>
//         <h3>33. Single Button Counter</h3>
//         <p>Count: {count}</p>
//         <button onClick={() => setCount(count + 1)}>Increase</button>
//       </section>

//       <hr />

//       {/* 34. Display Even or Odd */}
//       <section>
//         <h3>34. Even or Odd</h3>
//         <p>
//           Number {count} is {count % 2 === 0 ? "Even" : "Odd"}
//         </p>
//       </section>

//       <hr />

//       {/* 35. Toggle between two texts */}
//       <section>
//         <h3>35. Toggle Text</h3>
//         <button onClick={() => setToggleText(!toggleText)}>
//           Toggle
//         </button>
//         <p>{toggleText ? "Hello" : "Goodbye"}</p>
//       </section>

//       <hr />

//       {/* 36. Checkbox with checked status */}
//       <section>
//         <h3>36. Checkbox Status</h3>
//         <input
//           type="checkbox"
//           onChange={(e) => setChecked(e.target.checked)}
//         />
//         <p>Checked: {checked.toString()}</p>
//       </section>

//       <hr />

//       {/* 37. Show message when checkbox is checked */}
//       <section>
//         <h3>37. Checkbox Message</h3>
//         {checked && <p>Checkbox is checked!</p>}
//       </section>

//       <hr />

//       {/* 38. Dropdown and selected value */}
//       <section>
//         <h3>38. Dropdown</h3>
//         <select onChange={(e) => setSelected(e.target.value)}>
//           <option value="">Select</option>
//           <option value="Apple">Apple</option>
//           <option value="Banana">Banana</option>
//         </select>
//         <p>Selected: {selected}</p>
//       </section>

//       <hr />

//       {/* 39. Change heading text */}
//       <section>
//         <h3>39. Change Heading</h3>
//         <h2>{heading}</h2>
//         <button onClick={() => setHeading("Heading Changed!")}>
//           Change Heading
//         </button>
//       </section>

//       <hr />

//       {/* 40. Ternary operator message */}
//       <section>
//         <h3>40. Ternary Operator</h3>
//         <p>{show ? "Hello User" : "Goodbye User"}</p>
//         <button onClick={() => setShow(!show)}>Toggle Message</button>
//       </section>

//     </div>
//   );
// }

// export default App;
//task 41-50
// 

//Task (1-50) - 30.01.2026
//Task (1-10)
// import React, { useState } from "react";

// export default function Tasks1to10() {
//   const [count, setCount] = useState(0);
//   const [dark, setDark] = useState(false);
//   const [text, setText] = useState("");

//   const hour = new Date().getHours();
//   const greeting = hour < 12 ? "Good Morning" : "Good Evening";

//   return (
//     <div>
//       <h1>Tasks 1–10</h1>

//       {/* Task 1 */}
//       <h3>1. Counter</h3>
//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//       <p>Count: {count}</p>

//       {/* Task 2 */}
//       <h3>2. Disable Decrement at Zero</h3>
//       <button disabled={count === 0} onClick={() => setCount(count - 1)}>
//         Decrement
//       </button>

//       {/* Task 3 */}
//       <h3>3. Limit Message</h3>
//       {count > 10 && <p>Count reached limit</p>}

//       {/* Task 4 */}
//       <h3>4. Toggle Text Color</h3>
//       <p style={{ color: dark ? "white" : "black", background: "gray" }}>
//         Sample Text
//       </p>
//       <button onClick={() => setDark(!dark)}>Toggle</button>

//       {/* Task 5 */}
//       <h3>5. Greeting</h3>
//       <p>{greeting}</p>

//       {/* Task 6 */}
//       <h3>6. Input Length</h3>
//       <input onChange={(e) => setText(e.target.value)} />
//       <p>Length: {text.length}</p>

//       {/* Task 7 */}
//       <h3>7. Limit to 20 Characters</h3>
//       <input maxLength={20} onChange={(e) => setText(e.target.value)} />

//       {/* Task 8 */}
//       <h3>8. Remaining Characters</h3>
//       <p>Remaining: {20 - text.length}</p>

//       {/* Task 9 */}
//       <h3>9. Display List</h3>
//       <ul>
//         {["Apple", "Banana"].map((item, i) => (
//           <li key={i}>{item}</li>
//         ))}
//       </ul>

//       {/* Task 10 */}
//       <h3>10. Empty List Message</h3>
//       {[].length === 0 && <p>No items available</p>}
//     </div>
//   );
// }

//task(11-20)
// import React, { useState } from "react";

// export default function Tasks11to20() {
//   const [items, setItems] = useState([]);
//   const [input, setInput] = useState("");
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [num, setNum] = useState("");

//   /* Task 11 + 12 */
//   const addItem = () => {
//     if (!input) return;
//     setItems([...items, input]);
//     setInput(""); // clears input
//   };

//   /* Task 13 */
//   const removeLast = () => {
//     setItems(items.slice(0, -1));
//   };

//   /* Task 14 */
//   const removeItem = (index) => {
//     setItems(items.filter((_, i) => i !== index));
//     setSelectedIndex(null);
//   };

//   /* Task 16 */
//   const toggleSelect = (index) => {
//     setSelectedIndex(selectedIndex === index ? null : index);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Tasks 11–20</h1>

//       {/* 11. Add Item */}
//       <h3>11. Add Item</h3>
//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button onClick={addItem}>Add</button>

//       {/* 12. Input Cleared */}
//       <h3>12. Input Cleared After Add</h3>
//       <p>Input Value: {input || "(empty)"}</p>

//       {/* 13. Remove Last */}
//       <h3>13. Remove Last Item</h3>
//       <button onClick={removeLast}>Remove Last</button>

//       {/* 14. Remove Specific Item */}
//       <h3>14. Remove Specific Item</h3>
//       <ul>
//         {items.map((item, index) => (
//           <li key={index}>
//             {item}
//             <button onClick={() => removeItem(index)}>❌</button>
//           </li>
//         ))}
//       </ul>

//       {/* 15. Highlight Selected */}
//       <h3>15. Highlight Selected Item</h3>
//       <ul>
//         {items.map((item, index) => (
//           <li
//             key={index}
//             onClick={() => toggleSelect(index)}
//             style={{
//               backgroundColor:
//                 selectedIndex === index ? "yellow" : "transparent",
//               cursor: "pointer",
//             }}
//           >
//             {item}
//           </li>
//         ))}
//       </ul>

//       {/* 16. Toggle Selection */}
//       <h3>16. Toggle Selection</h3>
//       <p>
//         Selected Item Index:{" "}
//         {selectedIndex !== null ? selectedIndex : "None"}
//       </p>

//       {/* 17. Total Items */}
//       <h3>17. Total Number of Items</h3>
//       <p>{items.length}</p>

//       {/* 18. Count Exceeds 5 */}
//       <h3>18. Count Exceeds 5</h3>
//       {items.length > 5 && <p>List exceeds 5 items</p>}

//       {/* 19. Disable Add Button */}
//       <h3>19. Disable Add Button When Input Empty</h3>
//       <button disabled={!input}>Disabled When Empty</button>

//       {/* 20. Square Number */}
//       <h3>20. Square Number</h3>
//       <input
//         type="number"
//         value={num}
//         onChange={(e) => setNum(e.target.value)}
//       />
//       <p>Square: {num !== "" ? num * num : "-"}</p>
//     </div>
//   );
// }


// task (21-30)
// import React, { useState } from "react";

// /* Task 25–27: Reusable Button Component */
// function Button({ text, onClick }) {
//   return <button onClick={onClick}>{text}</button>;
// }

// /* Task 28–29: Reusable Card Component */
// function Card({ title, children }) {
//   return (
//     <div style={{ border: "1px solid black", padding: 10, marginBottom: 10 }}>
//       <h4>{title}</h4>
//       {children}
//     </div>
//   );
// }

// export default function Tasks21to30() {
//   const [todos, setTodos] = useState([]);
//   const [task, setTask] = useState("");
//   const [filter, setFilter] = useState("ALL");

//   /* Task 21 */
//   const addTodo = () => {
//     if (!task) return;
//     setTodos([...todos, { text: task, completed: false }]);
//     setTask("");
//   };

//   /* Task 22 */
//   const toggleTodo = (index) => {
//     setTodos(
//       todos.map((todo, i) =>
//         i === index ? { ...todo, completed: !todo.completed } : todo
//       )
//     );
//   };

//   /* Task 24 */
//   const filteredTodos =
//     filter === "COMPLETED"
//       ? todos.filter((t) => t.completed)
//       : todos;

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Tasks 21–30</h1>

//       {/* 21. Todo Add + Delete */}
//       <h3>21. Todo List (Add + Delete)</h3>
//       <input
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />
//       <Button text="Add Todo" onClick={addTodo} />

//       {todos.map((todo, index) => (
//         <div key={index}>
//           {todo.text}
//           <Button
//             text="Delete"
//             onClick={() =>
//               setTodos(todos.filter((_, i) => i !== index))
//             }
//           />
//         </div>
//       ))}

//       {/* 22. Mark Todo Completed */}
//       <h3>22. Mark Todo Completed</h3>
//       {todos.map((todo, index) => (
//         <p
//           key={index}
//           onClick={() => toggleTodo(index)}
//           style={{
//             cursor: "pointer",
//             textDecoration: todo.completed ? "line-through" : "none",
//           }}
//         >
//           {todo.text}
//         </p>
//       ))}

//       {/* 23. Completed Todo Count */}
//       <h3>23. Completed Todos Count</h3>
//       <p>{todos.filter((t) => t.completed).length}</p>

//       {/* 24. Filter Todos */}
//       <h3>24. Filter Todos</h3>
//       <button onClick={() => setFilter("ALL")}>All</button>
//       <button onClick={() => setFilter("COMPLETED")}>Completed</button>

//       {filteredTodos.map((todo, index) => (
//         <p key={index}>{todo.text}</p>
//       ))}

//       {/* 25–27. Reusable Button */}
//       <h3>25–27. Reusable Button Component</h3>
//       <Button text="Click Me" onClick={() => alert("Button Clicked")} />

//       {/* 28–29. Reusable Card */}
//       <h3>28–29. Card Component with Props</h3>
//       <Card title="Card 1">This is card content</Card>
//       <Card title="Card 2">Another card content</Card>

//       {/* 30. Render Multiple Cards */}
//       <h3>30. Render Multiple Cards Using Array</h3>
//       {["Apple", "Banana", "Orange"].map((item, index) => (
//         <Card key={index} title={item}>
//           Fruit Name: {item}
//         </Card>
//       ))}
//     </div>
//   );
// }

//task(31-40)
// import React, { useEffect, useState } from "react";

// export default function Tasks31to40() {
//   const [showModal, setShowModal] = useState(false);
//   const [dropdown, setDropdown] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [stateValue, setStateValue] = useState(0);
//   const [toggle, setToggle] = useState(true);

//   /* 35 */
//   useEffect(() => {
//     setTimeout(() => setLoading(false), 2000);
//   }, []);

//   /* 36 + 37 */
//   useEffect(() => {
//     document.title = "Tasks 31–40";
//     console.log("Component Loaded");
//   }, []);

//   /* 38 */
//   useEffect(() => {
//     console.log("State Changed:", stateValue);
//   }, [stateValue]);

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Tasks 31–40</h1>

//       {/* 31 */}
//       <h3>31. Show Modal</h3>
//       <button onClick={() => setShowModal(true)}>Open Modal</button>

//       {/* 32 */}
//       {showModal && (
//         <div style={{ border: "1px solid black", padding: 10 }}>
//           <p>This is Modal</p>
//           <button onClick={() => setShowModal(false)}>Close Modal</button>
//         </div>
//       )}

//       {/* 33 */}
//       <h3>33. Dropdown Filter</h3>
//       <select onChange={(e) => setDropdown(e.target.value)}>
//         <option value="">Select</option>
//         <option value="Apple">Apple</option>
//         <option value="Banana">Banana</option>
//       </select>

//       {/* 34 */}
//       <h3>34. Selected Dropdown Value</h3>
//       <p>{dropdown}</p>

//       {/* 35 */}
//       <h3>35. Loading Text (2 seconds)</h3>
//       <p>{loading ? "Loading..." : "Loaded Successfully"}</p>

//       {/* 36 */}
//       <h3>36. Change Document Title</h3>
//       <p>Check browser tab title</p>

//       {/* 37 */}
//       <h3>37. Console Log on Load</h3>
//       <p>Check console</p>

//       {/* 38 */}
//       <h3>38. Console Log on State Change</h3>
//       <button onClick={() => setStateValue(stateValue + 1)}>
//         Change State
//       </button>

//       {/* 39 */}
//       <h3>39. Toggle Components</h3>
//       <button onClick={() => setToggle(!toggle)}>Toggle</button>
//       {toggle ? <p>Component A</p> : <p>Component B</p>}

//       {/* 40 */}
//       <h3>40. Image Gallery</h3>
//       {["https://via.placeholder.com/80", "https://via.placeholder.com/100"].map(
//         (img, i) => (
//           <img key={i} src={img} alt="" style={{ margin: 5 }} />
//         )
//       )}
//     </div>
//   );
// }

//task(41-50)
// import React, { useEffect, useState } from "react";

// export default function Tasks41to50() {
//   const [imgUrl, setImgUrl] = useState("");
//   const [activeTab, setActiveTab] = useState("Tab1");
//   const [checked, setChecked] = useState([]);
//   const [storage, setStorage] = useState("");
//   const [list, setList] = useState([]);
//   const [input, setInput] = useState("");
//   const [filter, setFilter] = useState("");

//   /* 48 */
//   useEffect(() => {
//     const saved = localStorage.getItem("data");
//     if (saved) setStorage(saved);
//   }, []);

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Tasks 41–50</h1>

//       {/* 41 */}
//       <h3>41. Image Preview</h3>
//       <input
//         placeholder="Enter Image URL"
//         onChange={(e) => setImgUrl(e.target.value)}
//       />
//       {imgUrl && <img src={imgUrl} alt="" width="100" />}

//       {/* 42 */}
//       <h3>42. Tab Switcher</h3>
//       <button onClick={() => setActiveTab("Tab1")}>Tab 1</button>
//       <button onClick={() => setActiveTab("Tab2")}>Tab 2</button>

//       {/* 43 */}
//       <h3>43. Active Tab</h3>
//       <p>{activeTab}</p>

//       {/* 44 */}
//       <h3>44. Checkbox List</h3>
//       {["A", "B", "C"].map((item) => (
//         <label key={item}>
//           <input
//             type="checkbox"
//             onChange={(e) =>
//               setChecked(
//                 e.target.checked
//                   ? [...checked, item]
//                   : checked.filter((c) => c !== item)
//               )
//             }
//           />
//           {item}
//         </label>
//       ))}

//       {/* 45 */}
//       <h3>45. Checked Count</h3>
//       <p>{checked.length}</p>

//       {/* 46 */}
//       <h3>46. Submit Button Condition</h3>
//       {checked.length > 0 && <button>Submit</button>}

//       {/* 47 */}
//       <h3>47. Store Data in LocalStorage</h3>
//       <input onChange={(e) => setStorage(e.target.value)} />
//       <button onClick={() => localStorage.setItem("data", storage)}>
//         Save
//       </button>

//       {/* 48 */}
//       <h3>48. Retrieve LocalStorage Data</h3>
//       <p>{storage}</p>

//       {/* 49 */}
//       <h3>49. Clear LocalStorage</h3>
//       <button onClick={() => { localStorage.clear(); setStorage(""); }}>
//         Clear
//       </button>

//       {/* 50 */}
//       <h3>50. Input + List + Filter</h3>
//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button onClick={() => { setList([...list, input]); setInput(""); }}>
//         Add
//       </button>

//       <input
//         placeholder="Filter"
//         onChange={(e) => setFilter(e.target.value)}
//       />

//       <ul>
//         {list
//           .filter((item) => item.includes(filter))
//           .map((item, i) => (
//             <li key={i}>{item}</li>
//           ))}
//       </ul>
//     </div>
//   );
// }

//task(1-50) - 30.01.2026
//task(1-10) 
//  import { useEffect, useState } from "react";

// export default function App() {
//   const [task, setTask] = useState(1);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Tasks 1–10 (Separate Output)</h2>

//       {/* Task Selector Buttons */}
//       <div style={{ marginBottom: 20 }}>
//         {Array.from({ length: 10 }, (_, i) => (
//           <button
//             key={i}
//             onClick={() => setTask(i + 1)}
//             style={{ margin: 3 }}
//           >
//             Task {i + 1}
//           </button>
//         ))}
//       </div>

//       {/* Output Area */}
//       {task === 1 && <Task1 />}
//       {task === 2 && <Task2 />}
//       {task === 3 && <Task3 />}
//       {task === 4 && <Task4 />}
//       {task === 5 && <Task5 />}
//       {task === 6 && <Task6 />}
//       {task === 7 && <Task7 />}
//       {task === 8 && <Task8 />}
//       {task === 9 && <Task9 />}
//       {task === 10 && <Task10 />}
//     </div>
//   );
// }

// /* ================= TASK 1 ================= */
// // Build a toggleable sidebar layout
// function Task1() {
//   const [open, setOpen] = useState(false);
//   return (
//     <>
//       <h3>Task 1: Toggle Sidebar</h3>
//       <button onClick={() => setOpen(!open)}>Toggle Sidebar</button>
//       {open && <div style={{ border: "1px solid" }}>Sidebar Content</div>}
//     </>
//   );
// }

// /* ================= TASK 2 ================= */
// // Highlight active menu item on click
// function Task2() {
//   const [active, setActive] = useState("");
//   return (
//     <>
//       <h3>Task 2: Active Menu</h3>
//       {["Home", "About", "Contact"].map((m) => (
//         <p
//           key={m}
//           onClick={() => setActive(m)}
//           style={{ color: active === m ? "red" : "black", cursor: "pointer" }}
//         >
//           {m}
//         </p>
//       ))}
//     </>
//   );
// }

// /* ================= TASK 3 ================= */
// // Dropdown close when clicking outside
// function Task3() {
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const close = () => setOpen(false);
//     window.addEventListener("click", close);
//     return () => window.removeEventListener("click", close);
//   }, []);

//   return (
//     <>
//       <h3>Task 3: Dropdown Outside Click</h3>
//       <button onClick={(e) => { e.stopPropagation(); setOpen(!open); }}>
//         Toggle Dropdown
//       </button>
//       {open && <p>Dropdown Content</p>}
//     </>
//   );
// }

// /* ================= TASK 4 ================= */
// // Tooltip on hover
// function Task4() {
//   return (
//     <>
//       <h3>Task 4: Tooltip</h3>
//       <span title="Tooltip Text">Hover me</span>
//     </>
//   );
// }

// /* ================= TASK 5 ================= */
// // Accordion (only one open)
// function Task5() {
//   const [open, setOpen] = useState(null);
//   return (
//     <>
//       <h3>Task 5: Accordion</h3>
//       {[1, 2].map((n) => (
//         <div key={n}>
//           <button onClick={() => setOpen(n)}>Section {n}</button>
//           {open === n && <p>Content {n}</p>}
//         </div>
//       ))}
//     </>
//   );
// }

// /* ================= TASK 6 ================= */
// // Modal close on ESC
// function Task6() {
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     const esc = (e) => e.key === "Escape" && setShow(false);
//     window.addEventListener("keydown", esc);
//     return () => window.removeEventListener("keydown", esc);
//   }, []);

//   return (
//     <>
//       <h3>Task 6: Modal ESC Close</h3>
//       <button onClick={() => setShow(true)}>Open Modal</button>
//       {show && <p>Modal Open (Press ESC)</p>}
//     </>
//   );
// }

// /* ================= TASK 7 ================= */
// // Disable background scroll when modal open
// function Task7() {
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow = show ? "hidden" : "auto";
//   }, [show]);

//   return (
//     <>
//       <h3>Task 7: Disable Scroll</h3>
//       <button onClick={() => setShow(!show)}>Toggle Modal</button>
//       {show && <p>Scroll Disabled</p>}
//     </>
//   );
// }

// /* ================= TASK 8 ================= */
// // Notification auto hide
// function Task8() {
//   const [show, setShow] = useState(false);

//   const notify = () => {
//     setShow(true);
//     setTimeout(() => setShow(false), 3000);
//   };

//   return (
//     <>
//       <h3>Task 8: Auto-hide Notification</h3>
//       <button onClick={notify}>Show Notification</button>
//       {show && <p>Notification Message</p>}
//     </>
//   );
// }

// /* ================= TASK 9 ================= */
// // Sticky header style change
// function Task9() {
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <>
//       <h3>Task 9: Sticky Header</h3>
//       <div style={{ background: scrolled ? "black" : "gray", color: "white" }}>
//         Header
//       </div>
//       <div style={{ height: 300 }} />
//     </>
//   );
// }

// /* ================= TASK 10 ================= */
// // Back to Top button
// function Task10() {
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setShow(window.scrollY > 200);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <>
//       <h3>Task 10: Back To Top</h3>
//       <div style={{ height: 400 }} />
//       {show && (
//         <button onClick={() => window.scrollTo(0, 0)}>
//           Back to Top
//         </button>
//       )}
//     </>
//   );
// }

//task (11-20)
// import { useEffect, useState } from "react";

// export default function App() {
//   const [task, setTask] = useState(11);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Tasks 11–20</h2>

//       {[...Array(10)].map((_, i) => (
//         <button key={i} onClick={() => setTask(i + 11)} style={{ margin: 4 }}>
//           Task {i + 11}
//         </button>
//       ))}

//       {task === 11 && <Task11 />}
//       {task === 12 && <Task12 />}
//       {task === 13 && <Task13 />}
//       {task === 14 && <Task14 />}
//       {task === 15 && <Task15 />}
//       {task === 16 && <Task16 />}
//       {task === 17 && <Task17 />}
//       {task === 18 && <Task18 />}
//       {task === 19 && <Task19 />}
//       {task === 20 && <Task20 />}
//     </div>
//   );
// }

// /* 11 Responsive Navbar Toggle */
// function Task11() {
//   const [open, setOpen] = useState(false);
//   return (
//     <>
//       <h3>Task 11</h3>
//       <button onClick={() => setOpen(!open)}>Toggle Menu</button>
//       {open && <p>Navbar Items</p>}
//     </>
//   );
// }

// /* 12 Highlight Form Field on Focus */
// function Task12() {
//   return (
//     <>
//       <h3>Task 12</h3>
//       <input style={{ outlineColor: "blue" }} placeholder="Focus me" />
//     </>
//   );
// }

// /* 13 Helper Text on Focus */
// function Task13() {
//   const [focus, setFocus] = useState(false);
//   return (
//     <>
//       <h3>Task 13</h3>
//       <input onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
//       {focus && <p>Helper text</p>}
//     </>
//   );
// }

// /* 14 Password Strength */
// function Task14() {
//   const [pwd, setPwd] = useState("");
//   const strength = pwd.length < 4 ? "Weak" : pwd.length < 8 ? "Medium" : "Strong";
//   return (
//     <>
//       <h3>Task 14</h3>
//       <input type="password" onChange={(e) => setPwd(e.target.value)} />
//       <p>{strength}</p>
//     </>
//   );
// }

// /* 15 Toggle Password */
// function Task15() {
//   const [show, setShow] = useState(false);
//   return (
//     <>
//       <h3>Task 15</h3>
//       <input type={show ? "text" : "password"} />
//       <button onClick={() => setShow(!show)}>Toggle</button>
//     </>
//   );
// }

// /* 16 Multi-select Dropdown */
// function Task16() {
//   const [items, setItems] = useState([]);
//   const toggle = (i) =>
//     setItems((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
//   return (
//     <>
//       <h3>Task 16</h3>
//       {["A", "B", "C"].map((i) => (
//         <label key={i}>
//           <input type="checkbox" onChange={() => toggle(i)} /> {i}
//         </label>
//       ))}
//       <p>{items.join(", ")}</p>
//     </>
//   );
// }

// /* 17 Filter List */
// function Task17() {
//   const [tag, setTag] = useState("");
//   const list = ["Apple", "Banana", "Orange"];
//   return (
//     <>
//       <h3>Task 17</h3>
//       <input onChange={(e) => setTag(e.target.value)} />
//       {list.filter((i) => i.includes(tag)).map((i) => (
//         <p key={i}>{i}</p>
//       ))}
//     </>
//   );
// }

// /* 18 Search Debounce */
// function Task18() {
//   const [text, setText] = useState("");
//   useEffect(() => {
//     const t = setTimeout(() => console.log(text), 500);
//     return () => clearTimeout(t);
//   }, [text]);
//   return (
//     <>
//       <h3>Task 18</h3>
//       <input onChange={(e) => setText(e.target.value)} />
//     </>
//   );
// }

// /* 19 Sort List */
// function Task19() {
//   const [list, setList] = useState(["C", "A", "B"]);
//   return (
//     <>
//       <h3>Task 19</h3>
//       <button onClick={() => setList([...list].sort())}>A–Z</button>
//       <button onClick={() => setList([...list].sort().reverse())}>Z–A</button>
//       {list.map((i) => (
//         <p key={i}>{i}</p>
//       ))}
//     </>
//   );
// }

// /* 20 Count After Filter */
// function Task20() {
//   const items = ["One", "Two", "Three"];
//   return (
//     <>
//       <h3>Task 20</h3>
//       <p>Total Count: {items.length}</p>
//     </>
//   );
// }

//Task(21-30)
// import { useState } from "react";

// export default function App() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Tasks 21–30 (All Outputs Displayed)</h2>

//       <Task21 />
//       <Task22 />
//       <Task23 />
//       <Task24 />
//       <Task25 />
//       <Task26 />
//       <Task27 />
//       <Task28 />
//       <Task29 />
//       <Task30 />
//     </div>
//   );
// }

// /* ================= TASK 21 ================= */
// // Paginate a list (manual logic)
// function Task21() {
//   const items = ["A", "B", "C", "D", "E"];
//   const pageItems = items.slice(0, 2);

//   return (
//     <section>
//       <h3>Task 21: Pagination</h3>
//       {pageItems.map((i) => (
//         <p key={i}>{i}</p>
//       ))}
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 22 ================= */
// // Disable pagination buttons at limits
// function Task22() {
//   return (
//     <section>
//       <h3>Task 22: Disable Pagination Buttons</h3>
//       <button disabled>Previous</button>
//       <button>Next</button>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 23 ================= */
// // Step progress indicator
// function Task23() {
//   return (
//     <section>
//       <h3>Task 23: Step Progress</h3>
//       <p>Step 1 → Step 2 → Step 3</p>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 24 ================= */
// // Move between steps
// function Task24() {
//   const [step, setStep] = useState(1);

//   return (
//     <section>
//       <h3>Task 24: Next / Previous</h3>
//       <p>Current Step: {step}</p>
//       <button onClick={() => setStep(step - 1)} disabled={step === 1}>
//         Previous
//       </button>
//       <button onClick={() => setStep(step + 1)} disabled={step === 3}>
//         Next
//       </button>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 25 ================= */
// // Prevent moving unless condition met
// function Task25() {
//   const [checked, setChecked] = useState(false);

//   return (
//     <section>
//       <h3>Task 25: Condition Before Next</h3>
//       <label>
//         <input type="checkbox" onChange={() => setChecked(!checked)} /> Accept
//         Terms
//       </label>
//       <br />
//       <button disabled={!checked}>Next</button>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 26 ================= */
// // Calculate subtotal & total
// function Task26() {
//   const price = 100;
//   const qty = 2;
//   const subtotal = price * qty;

//   return (
//     <section>
//       <h3>Task 26: Subtotal & Total</h3>
//       <p>Subtotal: ₹{subtotal}</p>
//       <p>Total: ₹{subtotal}</p>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 27 ================= */
// // Update total when quantity changes
// function Task27() {
//   const [qty, setQty] = useState(1);
//   const price = 100;

//   return (
//     <section>
//       <h3>Task 27: Update Total</h3>
//       <input
//         type="number"
//         value={qty}
//         onChange={(e) => setQty(+e.target.value)}
//       />
//       <p>Total: ₹{qty * price}</p>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 28 ================= */
// // Remove item and recalculate
// function Task28() {
//   const [items, setItems] = useState(["Item 1", "Item 2"]);

//   return (
//     <section>
//       <h3>Task 28: Remove Item</h3>
//       {items.map((i) => (
//         <p key={i}>
//           {i} <button onClick={() => setItems(items.filter((x) => x !== i))}>Remove</button>
//         </p>
//       ))}
//       <p>Total Items: {items.length}</p>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 29 ================= */
// // Apply discount conditionally
// function Task29() {
//   const amount = 500;
//   const discount = amount > 300 ? 50 : 0;

//   return (
//     <section>
//       <h3>Task 29: Conditional Discount</h3>
//       <p>Amount: ₹{amount}</p>
//       <p>Discount: ₹{discount}</p>
//       <p>Final: ₹{amount - discount}</p>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 30 ================= */
// // Reset values to initial state
// function Task30() {
//   const [count, setCount] = useState(5);

//   return (
//     <section>
//       <h3>Task 30: Reset State</h3>
//       <p>Value: {count}</p>
//       <button onClick={() => setCount(5)}>Reset</button>
//       <hr />
//     </section>
//   );
// }
//task(31-40)
// import { useState } from "react";

// export default function App() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Tasks 31–40 (All Outputs)</h2>

//       <Task31 />
//       <Task32 />
//       <Task33 />
//       <Task34 />
//       <Task35 />
//       <Task36 />
//       <Task37 />
//       <Task38 />
//       <Task39 />
//       <Task40 />
//     </div>
//   );
// }

// /* ================= TASK 31 ================= */
// // Reusable modal component
// function Modal({ show, children }) {
//   if (!show) return null;
//   return (
//     <div style={{ border: "1px solid black", padding: 10 }}>
//       {children}
//     </div>
//   );
// }

// function Task31() {
//   return (
//     <section>
//       <h3>Task 31: Reusable Modal</h3>
//       <Modal show={true}>Modal Content</Modal>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 32 ================= */
// // Pass dynamic content to modal
// function Task32() {
//   return (
//     <section>
//       <h3>Task 32: Dynamic Modal Content</h3>
//       <Modal show={true}>Dynamic Text Here</Modal>
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 33 ================= */
// // Reusable input with validation
// function Task33() {
//   const [val, setVal] = useState("");
//   return (
//     <section>
//       <h3>Task 33: Input Validation</h3>
//       <input onChange={(e) => setVal(e.target.value)} />
//       {!val && <p style={{ color: "red" }}>Required</p>}
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 34 ================= */
// // Inline validation error
// function Task34() {
//   const [email, setEmail] = useState("");
//   return (
//     <section>
//       <h3>Task 34: Inline Error</h3>
//       <input onChange={(e) => setEmail(e.target.value)} />
//       {!email.includes("@") && <p style={{ color: "red" }}>Invalid Email</p>}
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 35 ================= */
// // Reusable alert component
// function Alert({ type }) {
//   return <p style={{ color: type === "error" ? "red" : "green" }}>{type} alert</p>;
// }

// function Task35() {
//   return (
//     <section>
//       <h3>Task 35: Alert Component</h3>
//       <Alert type="success" />
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 36 ================= */
// // Alert variants
// function Task36() {
//   return (
//     <section>
//       <h3>Task 36: Alert Variants</h3>
//       <Alert type="success" />
//       <Alert type="error" />
//       <Alert type="warning" />
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 37 ================= */
// // Reusable table component
// function Table({ headers, rows }) {
//   return (
//     <table border="1">
//       <thead>
//         <tr>
//           {headers.map((h) => (
//             <th key={h}>{h}</th>
//           ))}
//         </tr>
//       </thead>
//       <tbody>
//         {rows.map((r, i) => (
//           <tr key={i}>
//             {r.map((c, j) => (
//               <td key={j}>{c}</td>
//             ))}
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// function Task37() {
//   return (
//     <section>
//       <h3>Task 37: Reusable Table</h3>
//       <Table headers={["Name"]} rows={[["Item 1"]]} />
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 38 ================= */
// // Pass headers & rows as props
// function Task38() {
//   return (
//     <section>
//       <h3>Task 38: Table Props</h3>
//       <Table headers={["ID", "Name"]} rows={[[1, "A"], [2, "B"]]} />
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 39 ================= */
// // Empty table state
// function Task39() {
//   const rows = [];
//   return (
//     <section>
//       <h3>Task 39: Empty Table</h3>
//       {rows.length === 0 ? <p>No Data</p> : <Table headers={[]} rows={rows} />}
//       <hr />
//     </section>
//   );
// }

// /* ================= TASK 40 ================= */
// // Row highlight on hover
// function Task40() {
//   return (
//     <section>
//       <h3>Task 40: Row Hover</h3>
//       <table border="1">
//         <tbody>
//           <tr style={{ cursor: "pointer" }}>
//             <td>Hover Me</td>
//           </tr>
//         </tbody>
//       </table>
//       <hr />
//     </section>
//   );
// }

//task(41-50)
import { useEffect, useState } from "react";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Tasks 41–50 (All Outputs)</h2>

      <Task41 />
      <Task42 />
      <Task43 />
      <Task44 />
      <Task45 />
      <Task46 />
      <Task47 />
      <Task48 />
      <Task49 />
      <Task50 />
    </div>
  );
}

/* ================= TASK 41 ================= */
// Dependent fields
function Task41() {
  const [country, setCountry] = useState("");
  return (
    <section>
      <h3>Task 41: Dependent Fields</h3>
      <select onChange={(e) => setCountry(e.target.value)}>
        <option>Select</option>
        <option>India</option>
      </select>
      {country && <input placeholder="State" />}
      <hr />
    </section>
  );
}

/* ================= TASK 42 ================= */
// Enable submit only if valid
function Task42() {
  const [val, setVal] = useState("");
  return (
    <section>
      <h3>Task 42: Form Validation</h3>
      <input onChange={(e) => setVal(e.target.value)} />
      <button disabled={!val}>Submit</button>
      <hr />
    </section>
  );
}

/* ================= TASK 43 ================= */
// Confirmation before delete
function Task43() {
  const remove = () => window.confirm("Are you sure?");
  return (
    <section>
      <h3>Task 43: Confirm Delete</h3>
      <button onClick={remove}>Delete</button>
      <hr />
    </section>
  );
}

/* ================= TASK 44 ================= */
// Undo delete
function Task44() {
  const [deleted, setDeleted] = useState(false);
  return (
    <section>
      <h3>Task 44: Undo Delete</h3>
      {!deleted ? (
        <button onClick={() => setDeleted(true)}>Delete</button>
      ) : (
        <button onClick={() => setDeleted(false)}>Undo</button>
      )}
      <hr />
    </section>
  );
}

/* ================= TASK 45 ================= */
// Live preview
function Task45() {
  const [text, setText] = useState("");
  return (
    <section>
      <h3>Task 45: Live Preview</h3>
      <input onChange={(e) => setText(e.target.value)} />
      <p>{text}</p>
      <hr />
    </section>
  );
}

/* ================= TASK 46 ================= */
// Sync inputs
function Task46() {
  const [text, setText] = useState("");
  return (
    <section>
      <h3>Task 46: Sync Inputs</h3>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <input value={text} readOnly />
      <hr />
    </section>
  );
}

/* ================= TASK 47 ================= */
// Persist state (localStorage)
function Task47() {
  const [val, setVal] = useState("");
  useEffect(() => {
    localStorage.setItem("data", val);
  }, [val]);
  return (
    <section>
      <h3>Task 47: Save State</h3>
      <input onChange={(e) => setVal(e.target.value)} />
      <hr />
    </section>
  );
}

/* ================= TASK 48 ================= */
// Restore state
function Task48() {
  const [val, setVal] = useState("");
  useEffect(() => {
    setVal(localStorage.getItem("data") || "");
  }, []);
  return (
    <section>
      <h3>Task 48: Restore State</h3>
      <input value={val} readOnly />
      <hr />
    </section>
  );
}

/* ================= TASK 49 ================= */
// Simulate API delay
function Task49() {
  const simulate = () => setTimeout(() => alert("API Done"), 2000);
  return (
    <section>
      <h3>Task 49: API Delay</h3>
      <button onClick={simulate}>Call API</button>
      <hr />
    </section>
  );
}

/* ================= TASK 50 ================= */
// Loader during API call
function Task50() {
  const [load, setLoad] = useState(false);

  const callApi = () => {
    setLoad(true);
    setTimeout(() => setLoad(false), 2000);
  };

  return (
    <section>
      <h3>Task 50: Loader</h3>
      <button onClick={callApi}>Fetch</button>
      {load && <p>Loading...</p>}
      <hr />
    </section>
  );
}








