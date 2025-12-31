import { Layout, Menu } from 'antd';
import { BellOutlined, UserOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Header } = Layout;

const HeaderComponent = () => {
  return (
    <Header style={{ background: '#fff', padding: 0 }}>
      <Menu mode="horizontal" theme="dark" style={{
        padding: '0 24px',
      }}>
      <div className="logo" style={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
        <img src="/assets/complaint.png" alt="logo" width={24} height={24}/>
      </div>
        <Menu.Item key="1" icon={<UserOutlined />}>
          <Link to={'/complaints/create'}>Fill Complaint</Link>
        </Menu.Item>
        <Menu.Item key="2" icon={<BellOutlined />}>
          <Link to={'/complaints'}>Own Complaints</Link>
        </Menu.Item>

      </Menu>
    </Header>
  );
};

export default HeaderComponent;


