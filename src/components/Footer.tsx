import { Layout } from 'antd';

const { Footer } = Layout;

const FooterComponent = () => (
  <Footer style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#001529',
    color: 'white',
  }}>
    Gensolv ©2022 Created by Gensolv
  </Footer>
);

export default FooterComponent;
