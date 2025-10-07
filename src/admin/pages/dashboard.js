import React from "react";
import { Row, Col } from "antd";
import "../../css/adminDashboard.css";
import {
  IconUsers,
  IconBox,
  IconShoppingCart,
  IconCurrencyRupee,
} from "@tabler/icons-react";

const AdminDashboard = () => {
  return (
    <div>
      <div className="main-content-header-card">
        <h1 className="main-content-header">Seller Dashboard</h1>
      </div>

      <div className="main-content-card">
        <div>
          <Row gutter={[20, 20]}>
            <Col xs={24} sm={12} md={12} lg={6}>
              <div className="dashboard-card card-sellers">
                <IconUsers size={40} stroke={1.5} />
                <p>Sellers</p>
                <h1>500</h1>
              </div>
            </Col>

            <Col xs={24} sm={12} md={12} lg={6}>
              <div className="dashboard-card card-products">
                <IconBox size={40} stroke={1.5} />
                <p>Products</p>
                <h1>1200</h1>
              </div>
            </Col>

            <Col xs={24} sm={12} md={12} lg={6}>
              <div className="dashboard-card card-orders">
                <IconShoppingCart size={40} stroke={1.5} />
                <p>Orders</p>
                <h1>950</h1>
              </div>
            </Col>

            <Col xs={24} sm={12} md={12} lg={6}>
              <div className="dashboard-card card-revenue">
                <IconCurrencyRupee size={40} stroke={1.5} />
                <p>Revenue</p>
                <h1>₹2.5L</h1>
              </div>
            </Col>
          </Row>
        </div>

        <div className="salses-overview-card">
          <p>salses-overview-card</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
