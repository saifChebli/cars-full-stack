import React from "react";
import { Card, Button, Input, Checkbox } from "antd";
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  UserOutlined,
} from "@ant-design/icons";
import "../Styles/Login.css";
import { Link } from "react-router-dom";

const ForgetPassword = () => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  return (
    <div>
      <div id="container">
        <Card hoverable style={{ width: 400 }}>
            <h1 className="text-center font-semibold text-xl mb-5 text-blue-500">Enter your e-mail for forget your password</h1>
          <div id="boxinputes" className="space-y-4">
            <Input
              placeholder="Enter your e-mail"
              prefix={<UserOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
            />
            <Link to="/login">Login with password ?</Link>
            <Button type="primary" size="large">
              Submit
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ForgetPassword;
