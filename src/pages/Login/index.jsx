import React from "react";
import "./style.scss";
import CustomInput from "../../components/Form(MUI)/CustomInput";
import { Typography } from "@mui/material";
import Button from "../../components/Form(MUI)/Button";
import {useNavigate} from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/");
        console.log("Login");
    }

  return (
    <div className="login-page">
      <div className="login-page__container">
        <div className="login-page__header">
          <Typography variant="h4" className="login-page__title">
            Login
          </Typography>
        </div>
        <div className="login-page__form">
          <CustomInput
            label="Email"
            placeholder="Email"
            type="email"
            isRequired
            // onChange={handleEmailChange}
            // value={email}
            // error={emailError}
            // touched={emailTouched}
          />
          <CustomInput
            label="Password"
            placeholder="Password"
            type="password"
            isRequired
            // onChange={handlePasswordChange}
            // value={password}
            // error={passwordError}
            // touched={passwordTouched}
          />
        </div>
        <div className="login-page__form-buttons">
          <Button onClick={handleLogin} >Login</Button>
        </div>
      </div>
    </div>
  );
}
