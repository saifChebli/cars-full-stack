import React from "react";
import { Card, Button, Input, Space, Form, Checkbox } from "antd";
import logo from "../assets/Photos/cars-dark.jpeg";
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  UserOutlined,
} from "@ant-design/icons";
import "../Styles/Login.css";
import { Link } from "react-router-dom";

const Login = () => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);

  return (
    <div id="container">
      <Card
        hoverable
        style={{ width: 400 }}
        cover={<img draggable={false} src={logo} alt="logo" />}
      >
        <div id="boxinputes">
          <Input
            placeholder="Enter your e-mail"
            prefix={<UserOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
          />

          <div className="passcard">
            <Input.Password
              placeholder="input password"
              className="inppass"
              visibilityToggle={{
                visible: passwordVisible,
                onVisibleChange: setPasswordVisible,
              }}
            />
            <Button
              onClick={() => setPasswordVisible((prevState) => !prevState)}
            >
              {passwordVisible ? "Hide" : "Show"}
            </Button>
          </div>

          <div className="forps">
            <Form.Item name="remember" valuePropName="checked" label={null}>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Link to="/forgetpassword">Forget password ?</Link>
          </div>
          <Button type="primary" size="large" >Login</Button>
        </div>
      </Card>
    </div>
  );
};

export default Login;
