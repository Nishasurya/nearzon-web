import React, { useState } from "react";
import { Table, Input, Button, Space, Tag, Typography } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined, ReloadOutlined } from "@ant-design/icons";

const { Title } = Typography;

const SellerInventory = () => {
  const [searchProduct, setSearchProduct] = useState("");
  const [searchSeller, setSearchSeller] = useState("");

  const data = [
    { key: 1, product: "Apple", seller: "Fresh Farms", stock: 120, price: "$1.5", lastUpdated: "2025-09-01" },
    { key: 2, product: "Milk", seller: "Dairy Best", stock: 45, price: "$2", lastUpdated: "2025-09-05" },
    { key: 3, product: "Bread", seller: "Bakery House", stock: 80, price: "$1.2", lastUpdated: "2025-09-10" },
    { key: 4, product: "Tomato", seller: "Veggie World", stock: 200, price: "$0.8", lastUpdated: "2025-09-11" },
  ];

  const filteredData = data.filter(
    (item) =>
      item.product.toLowerCase().includes(searchProduct.toLowerCase()) &&
      item.seller.toLowerCase().includes(searchSeller.toLowerCase())
  );

  const columns = [
    { title: "ID", dataIndex: "key", key: "id", width: "5%" },
    { title: "Product", dataIndex: "product", key: "product" },
    { title: "Seller", dataIndex: "seller", key: "seller" },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (text) => (
        <span style={{ color: text < 50 ? "red" : "inherit", fontWeight: text < 50 ? "bold" : "normal" }}>
          {text}
        </span>
      ),
    },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "Last Updated", dataIndex: "lastUpdated", key: "lastUpdated" },
    {
      title: "Actions",
      key: "actions",
      render: () => (
        <Space>
          <Button icon={<EditOutlined />} type="primary" size="small" />
          <Button icon={<DeleteOutlined />} danger size="small" />
        </Space>
      ),
    },
  ];
  return (
    <div>
      <div className="main-content-header-card">
        <h1 className="main-content-header">Sellar Investers</h1>
      </div>

      <div className="main-content-card">
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>

            <div>
              <Button type="primary" icon={<PlusOutlined />} style={{ marginRight: 8 }}>
                Add Inventory
              </Button>
              <Button icon={<ReloadOutlined />}>Reset</Button>
            </div>
          </div>

          <Space style={{ marginBottom: 16 }}>
            <Input
              placeholder="Search by product..."
              value={searchProduct}
              onChange={(e) => setSearchProduct(e.target.value)}
              style={{ width: 200 }}
            />
            <Input
              placeholder="Search by seller..."
              value={searchSeller}
              onChange={(e) => setSearchSeller(e.target.value)}
              style={{ width: 200 }}
            />
          </Space>

          <Table
            columns={columns}
            dataSource={filteredData}
            bordered
            pagination={false}
          />
        </div>
      </div>
    </div>
  )
}

export default SellerInventory;