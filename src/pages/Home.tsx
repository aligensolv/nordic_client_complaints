import { Button, Col, Row } from "antd"
import FooterComponent from "../components/Footer"
import HeaderComponent from "../components/Header"

export const Home = () => {
  return (
    <div style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh"
    }}>
        <HeaderComponent />
        <div style={{ flex: 1 }}>
            <Row justify="center" align="middle" style={{ padding: "24px 0" }}>
            <Col xs={24} sm={20} md={16} lg={12} xl={8}>
                <h1 style={{ textAlign: "center", fontSize: "32px", marginBottom: "16px" }}>Complaints</h1>
                <p style={{ fontSize: "18px", textAlign: "center" }}>
                Help us improve the services we offer to you by giving feedback
                on your experience.
                </p>
            </Col>
            </Row>
            <Row justify="center" align="middle" style={{ padding: "0 24px" }}>
            <Col xs={24} sm={20} md={16} lg={12} xl={8}>
                <Button type="primary" size="large" href="/complaints/create" block icon={
                <img src="assets/complaint.png" alt="logo" width={24} height={24}/>
                } style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}>
                Fill Complaint
                </Button>
            </Col>
            </Row>
        </div>
        <FooterComponent />
    </div>
  )
}
