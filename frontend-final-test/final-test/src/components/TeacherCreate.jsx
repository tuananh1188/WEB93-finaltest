import React, { useEffect, useState } from 'react';
import { Form, Input, Button, DatePicker, Select, Card, Row, Col, Space, Divider, message } from 'antd';
import { PlusOutlined, DeleteOutlined, SaveOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const { Option } = Select;

const TeacherCreate = () => {
  const [form] = Form.useForm();
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Lấy danh sách vị trí công tác để đổ vào Select
  useEffect(() => {
    axios.get('http://localhost:8080/teacher-positions')
      .then(res => setPositions(res.data.data))
      .catch(() => message.error("Không thể tải danh sách vị trí"));
  }, []);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const cleanDegrees = (values.degrees || []).filter(
      (d) => d.typeDegrees || d.school || d.major
    );
      // Chuẩn hóa dữ liệu ngày tháng trước khi gửi lên Backend
      const submitData = {
        ...values,
        degrees: cleanDegrees,
        teacherPositionsId: values.teacherPositions,
        dob: values.dob ? values.dob.format('YYYY-MM-DD') : null,
        startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : null,
      };

      await axios.post('http://localhost:8080/teachers', submitData);
      message.success("Tạo giáo viên thành công!");
      navigate('/'); // Quay về danh sách
    } catch (error) {
      const errorMsg = error.response?.data?.errors?.join(", ") || error.response?.data?.message || "Lỗi hệ thống";
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="TẠO THÔNG TIN GIÁO VIÊN" bordered={false}>
      <Form form={form} layout="vertical" onFinish={onFinish} scrollToFirstError>
        
        {/* PHẦN 1: THÔNG TIN CÁ NHÂN */}
        <Divider orientation="left">Thông tin cá nhân</Divider>
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
              <Input placeholder="VD: Nguyễn Văn A" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true }]}>
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="phoneNumber" label="Số điện thoại" rules={[{ required: true, pattern: /^[0-9]{10}$/, message: 'Nhập đúng 10 số' }]}>
              <Input placeholder="Nhập số điện thoại" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
              <Input placeholder="example@school.edu.vn" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="identity" label="Số CCCD" rules={[{ required: true }]}>
              <Input placeholder="Nhập số CCCD" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
              <Input placeholder="Địa chỉ thường trú" />
            </Form.Item>
          </Col>
        </Row>

        {/* PHẦN 2: THÔNG TIN CÔNG TÁC */}
        <Divider orientation="left">Thông tin công tác</Divider>
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item name="teacherPositions" label="Vị trí công tác" rules={[{ required: true }]}>
              <Select mode="multiple" placeholder="Chọn các vị trí">
                {positions.map(p => <Option key={p._id} value={p._id}>{p.name}</Option>)}
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="startDate" label="Ngày bắt đầu">
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>
        </Row>

        {/* PHẦN 3: HỌC VỊ (MẢNG ĐỘNG) */}
        <Divider orientation="left">Học vị</Divider>
        <Form.List name="degrees">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                  <Form.Item {...restField} name={[name, 'typeDegrees']} rules={[{ required: true, message: 'Bậc' }]}>
                    <Input placeholder="Bậc (Thạc sĩ...)" />
                  </Form.Item>
                  <Form.Item {...restField} name={[name, 'school']} rules={[{ required: true, message: 'Trường' }]}>
                    <Input placeholder="Tên trường" />
                  </Form.Item>
                  <Form.Item {...restField} name={[name, 'major']} rules={[{ required: true, message: 'Chuyên ngành' }]}>
                    <Input placeholder="Chuyên ngành" />
                  </Form.Item>
                  <Form.Item {...restField} name={[name, 'year']}>
                    <Input placeholder="Năm tốt nghiệp" type="number" />
                  </Form.Item>
                  <DeleteOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                </Space>
              ))}
              <Form.Item>
                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                  Thêm bằng cấp
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

        <Form.Item style={{ textAlign: 'right', marginTop: 20 }}>
          <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />} size="large">
            Lưu thông tin
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default TeacherCreate;