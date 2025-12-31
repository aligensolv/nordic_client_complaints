import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, message, Typography, Card } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { loginClient } from '../redux/features/auth_reducer';
import { useAppDispatch } from '../hooks/hooks';
import HeaderComponent from '../components/Header';
import FooterComponent from '../components/Footer';
const { Title } = Typography;

const ClientLogin = () => {
  const navigate = useNavigate();
  const [nationalId, setNationalId] = useState('');
  const dispatch = useAppDispatch();

  const onFinish = async () => {
    try {
      await dispatch(loginClient(nationalId));
      navigate('/complaints'); // Adjust as needed
    } catch (error) {
      message.error(error.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f0f2f5' }}>
      <HeaderComponent />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        flexGrow: 1,
        background: '#f0f2f5',
        padding: '20px'
      }}>
        <Card style={{ minWidth: '80%', background: 'rgba(255, 255, 255, 0.8)',
          boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: '24px', color: '#34495e' }}>
            Client Login
          </Title>
          <Form
            name="client_login"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="National ID"
              name="national_id"
              rules={[{ required: true, message: 'Please input your National ID!' }]}
            >
              <Input
                prefix={<LockOutlined className="site-form-item-icon" />}
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                placeholder="Enter your National ID"
              />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block size="large">
                Login
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
      <FooterComponent />
    </div>
  );
};

export default ClientLogin;
