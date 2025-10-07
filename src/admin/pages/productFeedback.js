import React, { useState } from 'react';
import { Table, Input, Button, Rate, Typography } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title } = Typography;

const ProductFeedback = () => {
    const [searchText, setSearchText] = useState('');
    const [filteredData, setFilteredData] = useState([]);

    const originalData = [
        {
            key: '1',
            product: 'Apple iPhone 15',
            customer: 'John Doe',
            rating: 5,
            comment: 'Excellent product!',
            date: '2025-09-01',
        },
        {
            key: '2',
            product: 'Samsung Galaxy S24',
            customer: 'Jane Smith',
            rating: 4,
            comment: 'Very good, but battery could be better.',
            date: '2025-09-03',
        },
        {
            key: '3',
            product: 'Sony Headphones',
            customer: 'Mike Johnson',
            rating: 3,
            comment: 'Average quality.',
            date: '2025-09-06',
        },
        {
            key: '4',
            product: 'Dell Laptop',
            customer: 'Emma Wilson',
            rating: 5,
            comment: 'Super fast and reliable!',
            date: '2025-09-08',
        },
    ];

    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchText(value);
        const filtered = originalData.filter(
            (item) =>
                item.product.toLowerCase().includes(value) ||
                item.customer.toLowerCase().includes(value) ||
                item.comment.toLowerCase().includes(value)
        );
        setFilteredData(filtered);
    };

    const handleReset = () => {
        setSearchText('');
        setFilteredData([]);
    };

    const columns = [
        {
            title: 'ID',
            dataIndex: 'key',
            key: 'key',
            width: 60,
        },
        {
            title: 'Product',
            dataIndex: 'product',
            key: 'product',
        },
        {
            title: 'Customer',
            dataIndex: 'customer',
            key: 'customer',
        },
        {
            title: 'Rating',
            dataIndex: 'rating',
            key: 'rating',
            render: (rating) => <Rate disabled defaultValue={rating} />,
        },
        {
            title: 'Comment',
            dataIndex: 'comment',
            key: 'comment',
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
        },
    ];

    return (
        <div>
            <div className="main-content-header-card">
                <h1 className="main-content-header">Product Feedback </h1>
            </div>

            <div className="main-content-card">
                <div style={{ padding: 24 }}>

                    <div style={{ display: 'flex', gap: '8px', marginBottom: 16 }}>
                        <Input
                            placeholder="Search by product, customer, or comment..."
                            value={searchText}
                            onChange={handleSearch}
                            prefix={<SearchOutlined />}
                            style={{ maxWidth: 300 }}
                        />
                        <Button icon={<ReloadOutlined />} onClick={handleReset}>
                            Reset
                        </Button>
                    </div>

                    <Table
                        columns={columns}
                        dataSource={searchText ? filteredData : originalData}
                        pagination={false}
                        bordered
                    />
                </div>
            </div>
        </div>
    )
}

export default ProductFeedback