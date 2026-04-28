import { Col, Row, Typography } from "antd";
const { Paragraph } = Typography;
const Copyright = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="py-2 bg-primary">
      <div className="container">
        <Row>
          <Col span={24}>
            <Paragraph className="mb-0 text-center text-white py-2">
              &copy; {year}. All Rights Reserved.
            </Paragraph>
          </Col>
        </Row>
      </div>
    </footer>
  );
};
export default Copyright;
