import { useState } from "react";
import {
  Button,
  Col,
  Divider,
  Form,
  Input,
  message,
  Row,
  Typography,
} from "antd";
import { useNavigate } from "react-router-dom";
const { Title } = Typography;

const initialState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Login = () => {
  const [state, setState] = useState(initialState);
  const [isProcessing, setIsProcessing] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleRegister = () => {
    let { email, password } = state;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find((user) => {
      return user.email === email && user.password === password;
    });

    if (!user) {
      return message.error("Invalid Credentials");
    }

    localStorage.setItem("user", JSON.stringify(user));

    console.log("user", user);
    setIsProcessing(true);
    message.success("Login Successful");
    setIsProcessing(false);

    navigate("/");

    // const id = Math.random().toString(36) + Math.random().toString(36);
    // const user = {
    //   fullName,
    //   email,
    //   password,
    //   id,
    //   status: "active",
    //   createAt: new Date().getTime(),
    // };

    // const users = JSON.parse(localStorage.getItem("users")) || [];

    // if (isUserFound) {
    //   return message.error("User already exists.");
    // }

    // setIsProcessing(true);
    // users.push(user);
    // localStorage.setItem("users", JSON.stringify(users));
  };
  return (
    <main className="auth">
      <div className="container">
        <div className="card p-2">
          <Title level={1} className="text-center">
            Login
          </Title>
          <Divider />
          <Form layout="vertical">
            <Row>
              <Col span={24}>
                <Form.Item label="Email" required>
                  <Input
                    type="email"
                    size="large"
                    placeholder="Enter your email"
                    name="email"
                    onChange={handleChange}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Password" required>
                  <Input.Password
                    size="large"
                    placeholder="Enter your password"
                    name="password"
                    onChange={handleChange}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item>
                  <Button
                    type="primary"
                    block
                    onClick={handleRegister}
                    loading={isProcessing}
                    htmlType="submit"
                  >
                    Login
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};
export default Login;
