import { Col, Row, Typography } from "antd";
import { useEffect, useState } from "react";

const { Title } = Typography;
const Hero = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setUser(user);
    console.log("user", user);
  }, []);

  return (
    <div>
      <div className="container">
        <Row>
          <Col span={24}>
            <Title level={1}>Home page</Title>
            <Title level={2}>Hero section</Title>

            <Title level={3}>UID: {user.id}</Title>
            <Title level={3}>FullName: {user.fullName}</Title>
            <Title level={3}>Email: {user.email}</Title>
            <Title level={3}>Password: {user.password}</Title>
          </Col>
        </Row>
      </div>
    </div>
  );
};
export default Hero;
