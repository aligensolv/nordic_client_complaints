import { Layout, Row, Col, Divider, Tag } from 'antd';
import { useAppSelector } from '../hooks/hooks';
import FooterComponent from '../components/Footer';
import HeaderComponent from '../components/Header';

const { Content } = Layout;

export const ViewComplaint = () => {
  const complaint = useAppSelector(state => state.complaint_provider.complaint);

  return (
    <Layout className="layout" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#f0f2f5'
    }}>
      <HeaderComponent />
      <Content style={{ padding: '0 50px', marginTop: 64, flexGrow: 1 }}>
        <div className="site-layout-background" style={{ padding: 24, minHeight: 380 }}>
          <h1 style={{ marginBottom: 0 }}>{'Parking Complaint'}</h1>
          <p style={{ marginBottom: '16px', fontSize: '14px', color: 'rgba(0, 0, 0, 0.45)' }}>{complaint?.created_at}</p>

          <Divider style={{ margin: '16px 0' }}/>

          <Row gutter={[16, 16]}>
            <Col span={8}>
              <p><b>Type:</b> <Tag color="blue">{complaint?.type}</Tag></p>
            </Col>
            <Col span={8}>
              <p><b>Status:</b> {complaint?.status}</p>
            </Col>
            <Col span={8}>
              <p><b>Phone Number:</b> <Tag color="green">{complaint?.phone_number}</Tag></p>
            </Col>
            <Col span={8}>
              <p><b>Plate Number:</b> <Tag color="purple">{complaint?.plate_number}</Tag></p>
            </Col>
            <Col span={8}>
              <p><b>National ID:</b> <Tag color="volcano">{complaint?.national_id}</Tag></p>
            </Col>
            <Col span={8}>
              <p><b>Location Address:</b> <Tag color="orange" style={{ wordBreak: 'break-all', width: '100%', textWrap: 'wrap' }}>{complaint?.location.address}</Tag></p>
            </Col>
            <Col span={8}>
              <p><b>Location Name:</b> <Tag color="cyan">{complaint?.location.name}</Tag></p>
            </Col>
          </Row>

          <Divider style={{ margin: '16px 0' }}/>



        </div>
      </Content>
      <FooterComponent />
    </Layout>
    


  );
};


