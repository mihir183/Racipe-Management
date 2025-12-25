import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Routing } from "./Layout";
import { Bounce, ToastContainer } from "react-toastify";
import PrivateRoute from "./PrivateRoute";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route element={<PrivateRoute />}>
            {Routing.map((ele) => (
              <Route key={ele.path} path={ele.path} element={<ele.element />} />
            ))}
          </Route>
          <Route path="/" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
};

export default App;
