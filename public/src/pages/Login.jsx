import React, { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import styled from "styled-components";
import Logo from "../assets/mylogo.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { loginRoute } from "../utils/APIRoutes";
import SocialLoginButtons from "../components/SocialLoginButtons";

function Login() {
  const navigate = useNavigate();
  const toastOptions = {
    position: "bottom-right",
    autoClose: 8000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

 /* useEffect(() => {
    if (localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate("/");
    }
  }, []);*/

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleValidation = () => {
    const { password, confirmPassword, username, email } = formData;
    if (password === "") {
      toast.error(
        "Username and Password is required.",toastOptions
      );
      return false;
    } else if (username.length=== "") {
      toast.error(
        "Username and Password is required.",toastOptions
      );
      return false;
    } 
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (handleValidation()) {
      const { username, password } = formData;
      const { data } = await axios.post(loginRoute, {
        username,
        password,
      });

      if (data.status === false) {
        toast.error(data.msg, toastOptions);
      }
      if (data.status === true) {
        localStorage.setItem(
          process.env.REACT_APP_LOCALHOST_KEY,
          JSON.stringify(data.user)
        );
        navigate("/");
      }
    }
  };

  return (<>
    <FormContainer>
      <div className="brand">
        <img src={Logo} alt="logo" />
        <h1>CHATTER BOX</h1>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          min="3"
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit" className="btn">Login</button>
        <SocialLoginButtons/>
        <span>
          Don't have an account? <Link to="/register">Register</Link>
        </span>
      </form>
    </FormContainer>
    <ToastContainer/>
    </>
  );
}

const FormContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #151B54;

  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;

    img {
      height: 5rem;
    }

    h1 {
      color: white;
    }
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background: white;
    padding: 2rem;
    border-radius: 10px;
  }

  input {
    padding: 10px;
    border: 1px solid gray;
    border-radius: 5px;
  }

  .btn {
    padding: 10px;
    background: #151B54;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    &:hover {
      background-color: #1E90FF;
    }
  }

  span {
    margin-top: 10px;
    color: grey;
  }

  a {
    color:#1E90FF;
    text-decoration: none;
    font-weight: bold;
  }
;`

export default Login;