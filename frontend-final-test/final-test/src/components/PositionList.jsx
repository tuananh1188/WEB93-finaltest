import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Tag, Switch, message } from 'antd';
import axios from 'axios';

const PositionList = () => {
  const [positions, setPositions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchPositions = async () => {
    const res = await axios.get('http://localhost:8080/api/teacher-positions');
    setPositions(res.data.data);
  };

  useEffect(() => { fetchPositions(); }, []);

  const handleCreate = async (values) => {
    try {
      await axios.post('http://localhost:8080/api/teacher-positions', values);
      message.success("Tạo thành công!");
      setIsModalOpen(false);
      form.resetFields();
      fetchPositions();
    } catch (err) {
      message.error(err.response?.data?.message || "Lỗi khi tạo");
    }
  };

  const columns = [
    { title: 'STT', render: (t, r, i) => i + 1, width: 80 },
    { title: 'Mã', dataIndex: 'code' },
    { title: 'Tên vị trí', dataIndex: 'name' },
    { title: 'Trạng thái', dataIndex: 'isActive', render: (val) => <Tag color={val ? 'green' : 'red'}>{val ? 'Hoạt động' : 'Ngừng'}</Tag> },
    { title: 'Mô tả', dataIndex: 'des' }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>Danh mục vị trí công tác</h2>
        <Button type="primary" onClick={() => setIsModalOpen(true)}>+ Tạo mới</Button>
      </div>
      <Table dataSource={positions} columns={columns} rowKey="_id" bordered />
      
      <Modal title="Tạo vị trí công tác" open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} okText="Lưu">
        <Form form={form} layout="vertical" onFinish={handleCreate} initialValues={{ isActive: true }}>
          <Form.Item name="code" label="Mã" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="des" label="Mô tả"><Input.TextArea /></Form.Item>
          <Form.Item name="isActive" label="Trạng thái" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PositionList;