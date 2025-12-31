import { List, Avatar, Typography, Tag, Space, Button } from 'antd';
import HeaderComponent from '../components/Header';
import FooterComponent from '../components/Footer';
import Complaint from '../interfaces/Complaint';
import { useNavigate } from 'react-router-dom';
import { FaArrowCircleLeft } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import { useEffect } from 'react';
import { getAllClientComplaints, setCurrentComplaint } from '../redux/features/complaint_reducer';

const { Title } = Typography;

export const OwnComplaints = () => {
    const navigate = useNavigate();
    const complaints = useAppSelector(state => state.complaint_provider.complaints);

    const dispatch = useAppDispatch();
    const national_id = useAppSelector(state => state.auth_provider.national_id);
    
    useEffect(() => {
        if (national_id != null) {
          dispatch(getAllClientComplaints(national_id as string));
        }
      }, [dispatch, national_id]);

  const renderComplaintTypeTag = (type: string) => {
    const color = "blue"; 
    return <Tag color={color}>{type}</Tag>;
  };

  const handleComplaintClick = (complaint: Complaint) => {
    dispatch(setCurrentComplaint(complaint));
    navigate(`/complaints/${complaint._id}/view`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <HeaderComponent />
      <div style={{ padding: '20px', flex: 1 }}>
        <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '12px',
        }}>
            <Button icon={<FaArrowCircleLeft />} onClick={() => navigate(-1)} style={{  marginRight: '12px'  }}/>
            <Title level={2} style={{  fontFamily: "'Courier New', Courier, monospace",  margin: '0'  }}>My Complaints</Title>
        </div>
        <List
          itemLayout="horizontal"
          dataSource={complaints}
          renderItem={(complaint: Complaint) => (
            <div onClick={() => handleComplaintClick(complaint)} style={{
                cursor: 'pointer',
            }}>
                <List.Item style={{
                    background: '#dff2ff',
                    padding: '12px',
                    marginBottom: '12px',
                    borderRadius:'8px'
                }}>
              <List.Item.Meta
                avatar={<Avatar src="/assets/complain.png" />}
                title={complaint.type}
                description={complaint.location.address}
              />
              <div>
                <Space>
                  <Tag color="volcano">{complaint.status}</Tag>
                  {renderComplaintTypeTag(complaint.type)}
                  <span>{complaint.created_at}</span>
                </Space>
              </div>
            </List.Item>
            </div>
          )}
        />
      </div>
      <FooterComponent />
    </div>
  );
};
