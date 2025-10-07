import React, { useState } from "react";
import { Table, Input, Button, Space, Image } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const Shop = () => {
  const [searchText, setSearchText] = useState("");
  const [zipFilter, setZipFilter] = useState("");

  const dataSource = [
    {
      id: 1,
      name: "FreshMart Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image: "https://via.placeholder.com/50x30.png?text=Shop1",
      locations: "No locations",
    },
    {
      id: 2,
      name: "EVS Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image: "https://via.placeholder.com/50x30.png?text=Shop2",
      locations: "No locations",
    },
    {
      id: 8,
      name: "MS",
      description: "Test",
      image: "https://via.placeholder.com/50x30.png?text=Shop3",
      locations: "No locations",
    },
    {
      id: 4,
      name: "EVS Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image: "https://via.placeholder.com/50x30.png?text=Shop2",
      locations: "No locations",
    },
    {
      id: 6,
      name: "MS",
      description: "Test",
      image: "https://via.placeholder.com/50x30.png?text=Shop3",
      locations: "No locations",
    },
  ];

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Shop Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (text) => <Image width={50} src={text} />,
    },
    {
      title: "Locations",
      dataIndex: "locations",
      key: "locations",
    },
  ];

  return (
    <div>
      <div className="main-content-header-card">
        <h1 className="main-content-header">Shop</h1>
      </div>

      <div className="main-content-card">
        <div style={{ padding: "20px", background: "#fff" }}>


          <Space style={{ marginBottom: 16 }}>
            <Input
              placeholder="Search by name..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Input
              placeholder="Filter by ZIP code..."
              value={zipFilter}
              onChange={(e) => setZipFilter(e.target.value)}
            />
            <Button type="primary">Apply</Button>
            <Button>Reset</Button>
          </Space>

          <div style={{ marginBottom: 16, float: "right" }}>
            <Space>
              <Button type="primary" icon={<PlusOutlined />} style={{ background: "green" }}>
                Create Shop
              </Button>
              <Button icon={<EditOutlined />} style={{ background: "gold" }}>
                Edit
              </Button>
              <Button danger icon={<DeleteOutlined />}>
                Delete
              </Button>
            </Space>
          </div>

          <Table
            rowSelection={{ type: "radio" }}
            dataSource={dataSource}
            columns={columns}
            rowKey="id"
            pagination={false}
          />
        </div>
      </div>
    </div>)
}

export default Shop;