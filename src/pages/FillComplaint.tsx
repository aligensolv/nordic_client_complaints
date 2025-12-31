import { Button, Checkbox, Form, Input, Radio, Typography, Row, Col, notification, Upload, Image } from 'antd';
import FooterComponent from '../components/Footer';
import HeaderComponent from '../components/Header';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import { createComplaint } from '../redux/features/complaint_reducer';
import { FiUpload } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import FillComplaintProps from '../interfaces/FillComplaintProps';
import { useParams, useSearchParams } from 'react-router-dom';
import reload from '../utils/page_reloader';
import { getComplaintQrcode } from '../redux/features/complaint_qrcode_reducer';

const { Title } = Typography;

const FillComplaint = () => {
  const dispatch = useAppDispatch();
  const [otherSelected, setOtherSelected] = useState(false);
  const [followUpComplaint, setFollowUpComplaint] = useState(false); // State to manage follow-up complaint checkbox

  const [query] = useSearchParams();
  const complaint_qrcode = useAppSelector(state => state.complaint_qrcode_provider.complaint_qrcode)

  const {id} = useParams()

  

  useEffect(() => {
    dispatch(getComplaintQrcode(id))
  }, [dispatch, id])


  const handleSubmit = async (values: FillComplaintProps) => {
    console.log(values);

    const formData = new FormData();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
        );
        const data = await response.json();
        values.location = {
          name: query.get('location') || 'Oslo',
          address: data.display_name,
          coords: {
            lat: latitude,
            lng: longitude,
          },
        };
        formData.append('type', values.type);
        formData.append('other_type_description', values.other_type_description);
        formData.append('is_following', followUpComplaint ? 'true' : 'false');
        formData.append('plate_number', JSON.stringify(values.plate_number));
        formData.append('location', JSON.stringify(values.location));
        formData.append('complaint', values.image?.file as File);

        if(followUpComplaint){
          formData.append('phone_number', values.phone_number);
        }

        await dispatch(createComplaint(formData))
          .then(() => {
            notification.success({
              message: 'Complaint created successfully',
            });

            reload(3);
          })
          .catch((error: Error) => {
            notification.error({
              message: error.message,
            });
          });
      });
    }
  };

  const [imagePreview, setImagePreview] = useState<string | undefined>();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f0f2f5' }}>
      <HeaderComponent />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px' }}>
        <Title style={{ fontSize: '32px', textAlign: 'center', margin: '24px 0', fontFamily: "'Courier New', Courier, monospace" }}>
          Fill Complaint
        </Title>
        <Form layout="vertical" onFinish={handleSubmit} style={{ width: '100%', maxWidth: '1200px' }}>
          <Row gutter={24}>
            <Col span={24}>
              <Row gutter={[24, 24]} style={{ background: '#fff', borderRadius: '8px', boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', marginBottom: '24px' }}>
                <Col span={12}>
                  <p style={{ fontSize: '18px', fontWeight: '500', padding: '16px', borderBottom: '1px solid rgba(0, 0, 0, 0.06)' }}>Phone: {complaint_qrcode?.phone_number }</p>
                </Col>
                <Col span={12}>
                  <p style={{ fontSize: '18px', fontWeight: '500', padding: '16px', borderBottom: '1px solid rgba(0, 0, 0, 0.06)' }}>Location: {complaint_qrcode?.location}</p>
                </Col>
              </Row>
              <Form.Item
                label="Type of complaint"
                name="type"
                rules={[{ required: true, message: 'Please select a type' }]}
              >
                <Radio.Group onChange={(e) => setOtherSelected(e.target.value === 'Other')}>
                  {complaint_qrcode && complaint_qrcode.categories.map((category) => (
                    <Radio.Button value={category} key={category} style={{ marginRight: '4px' }}>
                      {category}
                    </Radio.Button>
                  ))}
                  <Radio.Button value="Other">Other</Radio.Button>
                </Radio.Group>
              </Form.Item>

              {otherSelected && (
                <Form.Item
                  label="Description"
                  name="other_type_description"
                  rules={[{ required: true, message: 'Enter Your Problem Here' }]}
                >
                  <Input.TextArea placeholder="Please provide a description" rows={4} />
                </Form.Item>
              )}

              <Form.Item
                label="Plate Number(Optional)"
                name="plate_number"
              >
                <Input placeholder="ABC-123" />
              </Form.Item>

              <div style={{
                display: 'flex',
                marginBottom: '16px',
              }}>
                <Checkbox onChange={(e) => setFollowUpComplaint(e.target.checked)} />
                <span style={{ marginLeft: '8px' }}>Follow up complaint?</span>
              </div>

              {followUpComplaint && (
                <Form.Item
                  label="Phone Number (without country code)"
                  name="phone_number"
                  rules={[{ required: true, message: 'Please input a valid phone number' }]}
                >
                  <Input placeholder="123456789" addonBefore={'NO'} />
                </Form.Item>
              )}
            </Col>
            <Col span={24} style={{ display: 'flex', justifyContent: 'end' }}>
              <Form.Item name="image">
                <Upload
                  listType="picture-card"
                  maxCount={1} // Limit to one image
                  style={{ width: '100%' }}
                  showUploadList={false}
                  beforeUpload={(file) => {
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onload = () => {
                      setImagePreview(reader.result as string);
                    };
                    return false;
                  }}
                  capture
                >
                  <Button icon={<FiUpload />}>Attach Image</Button>
                </Upload>
              </Form.Item>
            </Col>
            {imagePreview && (
              <div style={{ marginTop: '12px' }}>
                <Image src={imagePreview} />
              </div>
            )}
          </Row>
          <Form.Item>
            <Button type="primary" htmlType="submit" block style={{ marginTop: 24 }}>
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
      <FooterComponent />
    </div>
  );
};

export default FillComplaint;
