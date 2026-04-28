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
const { Title } = Typography;

const initialState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const [state, setState] = useState(initialState);
  // const [fullName, setFullName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  // const [confirmPassword, setConfirmPassword] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleRegister = () => {
    let { fullName, email, password, confirmPassword } = state;

    if (password !== confirmPassword) {
      return message.error("Password doesn't match");
    }

    const id = Math.random().toString(36) + Math.random().toString(36).slice(2);
    const user = {
      fullName,
      email,
      password,
      id,
      status: "active",
      createAt: new Date().getTime(),
    };

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const isUserFound = users.find((user) => {
      return user.email === email;
    });
    if (isUserFound) {
      return message.error("User already exists.");
    }

    setIsProcessing(true);
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    message.success("A new use has been successfully registered.");
    setIsProcessing(false);
  };
  return (
    <main className="auth">
      <div className="container">
        <div className="card p-2">
          <Title level={1} className="text-center">
            Register
          </Title>
          <Divider />
          <Form layout="vertical">
            <Row>
              <Col span={24}>
                <Form.Item label="Fullname" required>
                  <Input
                    type="text"
                    size="large"
                    placeholder="Enter your full name"
                    name="fullName"
                    onChange={handleChange}
                  />
                </Form.Item>
              </Col>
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
                <Form.Item label="Confirm Password" required>
                  <Input.Password
                    size="large"
                    placeholder="Enter your password again"
                    name="confirmPassword"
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
                    Register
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
export default Register;
