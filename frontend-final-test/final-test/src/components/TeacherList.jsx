import React, { useEffect, useState } from 'react';
import { Table, Avatar, Tag, Button } from 'antd';
import { Link } from 'react-router-dom';
import axios from 'axios';

const TeacherList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const fetchTeachers = async (page = 1) => {
    setLoading(true);
    const res = await axios.get(`http://localhost:8080/teachers?page=${page}&limit=10`);
    console.log("Dữ liệu từ API:", res.data);
    setData(res.data.data);
    setPagination({ ...pagination, current: page, total: res.data.pagination.totalItems });
    setLoading(false);
  };

  useEffect(() => { fetchTeachers(); }, []);

  const columns = [
    { title: 'Mã', dataIndex: 'code', key: 'code' },
    { 
      title: 'Giáo viên', 
      render: (_, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${record.code}`} />
          <div>
            <b>{record.userId?.name}</b>
            <div style={{ fontSize: '11px', color: '#888' }}>{record.userId?.email}</div>
          </div>
        </div>
      )
    },
    { 
        title: 'Vị trí công tác', 
        dataIndex: 'teacherPositionsId', 
        render: (pos) => pos.map(p => <Tag key={p._id}>{p.name}</Tag>) 
    },
    { title: 'Địa chỉ', dataIndex: ['userId', 'address'] },
    { 
      title: 'Trạng thái', 
      dataIndex: 'isActive', 
      render: (val) => <Tag color={val ? 'green' : 'red'}>{val ? 'Đang công tác' : 'Ngừng'}</Tag> 
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2>Danh sách giáo viên</h2>
        <Link to="/teachers/create"><Button type="primary">+ Tạo giáo viên</Button></Link>
      </div>
      <Table 
        columns={columns} 
        dataSource={data} 
        loading={loading}
        rowKey="_id"
        pagination={{ ...pagination, onChange: (page) => fetchTeachers(page) }}
      />
    </div>
  );
};

export default TeacherList;