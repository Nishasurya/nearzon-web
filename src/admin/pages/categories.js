import React, { useState } from "react";
import { Table, Input, Button, Space, Typography } from "antd";
import { PlusOutlined, ReloadOutlined, EditOutlined, DeleteOutlined, FolderOutlined } from "@ant-design/icons";

const { Title } = Typography;

const ProductCategories = () => {
    const [searchText, setSearchText] = useState("");

    const dataSource = [
        {
            id: 1,
            name: "Fruits",
            description: "Fresh fruits and seasonal produce",
            createdAt: "2025-08-10",
        },
        {
            id: 2,
            name: "Vegetables",
            description: "Green and leafy vegetables",
            createdAt: "2025-08-15",
        },
        {
            id: 3,
            name: "Dairy",
            description: "Milk, cheese, yogurt, and dairy products",
            createdAt: "2025-08-18",
        },
        {
            id: 4,
            name: "Bakery",
            description: "Bread, cakes, pastries, and baked goods",
            createdAt: "2025-09-01",
        },
    ];

    const filteredData = dataSource.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Category Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Created At",
            dataIndex: "createdAt",
            key: "createdAt",
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record) => (
                <Space>
                    <Button
                        type="primary"
                        icon={<EditOutlined />}
                        style={{ background: "#1677ff" }}
                    />
                    <Button
                        danger
                        icon={<DeleteOutlined />}
                    />
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div className="main-content-header-card">
                <h1 className="main-content-header">Product Categories </h1>
            </div>

            <div className="main-content-card">
                <div style={{ padding: "20px", background: "#fff" }}>


                    <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            style={{ background: "green" }}
                        >
                            Add Category
                        </Button>

                        <Space>
                            <Input
                                placeholder="Search by category name..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                            <Button icon={<ReloadOutlined />}>Reset</Button>
                        </Space>
                    </div>

                    <Table
                        dataSource={filteredData}
                        columns={columns}
                        rowKey="id"
                        pagination={false}
                    />
                </div>
            </div>
        </div>
    )
}

export default ProductCategories