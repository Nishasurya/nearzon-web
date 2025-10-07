import React, { useState } from "react";
import { Table, Input, Select, Button, Card, Row, Col } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import "../../css/productCatalog.css";

const { Option } = Select;

const ProductCatalog = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const handleReset = () => {
        setSearch("");
        setCategory("All");
        setMinPrice("");
        setMaxPrice("");
    };

    const data = [
        { key: 1, image: "☕", name: "Coffee", description: "Brewed beans", category: "Powder", price: "₹10", stock: 50 },
        { key: 2, image: "🥛", name: "Milo", description: "Choco drink", category: "Powder", price: "₹50", stock: 100 },
        { key: 3, image: "🍵", name: "3 Roses", description: "Tea powder", category: "Powder", price: "₹40", stock: 150 },
    ];

    const columns = [
        { title: "Image", dataIndex: "image", key: "image" },
        { title: "Name", dataIndex: "name", key: "name" },
        { title: "Description", dataIndex: "description", key: "description" },
        { title: "Category", dataIndex: "category", key: "category" },
        { title: "Price", dataIndex: "price", key: "price" },
        { title: "Stock", dataIndex: "stock", key: "stock" },
    ];

    return (
        <div>
            <div className="main-content-header-card">
                <h1 className="main-content-header">Product Catlog</h1>
            </div>

            <div className="main-content-card">

                <Row gutter={[10, 10]} className="filters">
                    <Col xs={24} sm={12} md={6}>
                        <Input
                            placeholder="Search by name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Select
                            style={{ width: "100%" }}
                            value={category}
                            onChange={(value) => setCategory(value)}
                        >
                            <Option value="All">All Categories</Option>
                            <Option value="Powder">Powder</Option>
                            <Option value="Drink">Drink</Option>
                        </Select>
                    </Col>
                    <Col xs={12} sm={6} md={4}>
                        <Input placeholder="Min Price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                    </Col>
                    <Col xs={12} sm={6} md={4}>
                        <Input placeholder="Max Price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                    </Col>
                    <Col xs={24} sm={6} md={4}>
                        <Button
                            icon={<ReloadOutlined />}
                            style={{
                                backgroundColor: "#001f54",
                                color: "#fff",
                                width: "100%",
                                fontWeight: "500",
                            }}
                            onClick={handleReset}
                        >
                            Reset
                        </Button>
                    </Col>
                </Row>

                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    className="product-table"
                />
            </div>
        </div>
    )
}

export default ProductCatalog