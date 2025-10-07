import React, { useState } from "react";
import { Table, Input, Button, Space, Typography } from "antd";
import { ReloadOutlined, TagOutlined } from "@ant-design/icons";

const { Title } = Typography;

const ProductBrands = () => {
    const [searchText, setSearchText] = useState("");

    const dataSource = [
        {
            id: 1,
            name: "Nestle",
            description: "Food & beverages brand",
            createdAt: "2025-08-12",
        },
        {
            id: 2,
            name: "Apple",
            description: "Electronics & gadgets",
            createdAt: "2025-08-20",
        },
        {
            id: 3,
            name: "Nike",
            description: "Sportswear & shoes",
            createdAt: "2025-09-02",
        },
        {
            id: 4,
            name: "Samsung",
            description: "Electronics and appliances",
            createdAt: "2025-09-05",
        },
    ];

    // filter by brand name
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
            title: "Brand Name",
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
    ];

    return (
        <div>
            <div className="main-content-header-card">
                <h1 className="main-content-header"> Brands</h1>
            </div>

            <div className="main-content-card">
                <div style={{ padding: "20px", background: "#fff" }}>

                    {/* Search + Reset */}
                    <div style={{ marginBottom: 16, display: "flex", justifyContent: "flex-end" }}>
                        <Space>
                            <Input
                                placeholder="Search by brand name..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                            <Button icon={<ReloadOutlined />} onClick={() => setSearchText("")}>
                                Reset
                            </Button>
                        </Space>
                    </div>

                    {/* Table */}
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

export default ProductBrands;