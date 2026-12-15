import React, { useContext, useEffect, useState } from "react";
import Spinner from "../components/common/spinner/spinner";
import Title from "../components/common/title/title";
import { getOrders } from "../services/orderService";
import './orders.css'
import { AuthContext } from "../contexts/authContext";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAdmin } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await getOrders();
                setOrders(response);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);


    return (
        <div className="orders-container">
            <Title text={isAdmin ? 'כל ההזמנות' : 'רשימת הזמנות'} />
            {loading && <Spinner />}
            {!loading && orders && (
                <div className="orders-list-container">
                    <ul className="orders-list">
                        {orders.map((order, index) => (
                            <li key={index} className="order-item">
                                <h3><p className="gold-text-gradient">מספר הזמנה: {order.orderId}</p></h3>
                                <p><strong>תיאור:</strong> {order.orderDescription}</p>
                                <p><strong>תאריך:</strong> {new Date(order.orderDate).toLocaleDateString('he-IL')}</p>
                                {isAdmin && order.userId && (
                                    <div className="order-user-details">
                                        <p><strong>שם:</strong> {order.userId.name}</p>
                                        <p><strong>מייל:</strong> <a href={`mailto:${order.userId.email}`}>{order.userId.email}</a></p>
                                        <p><strong>טלפון:</strong> <a href={`tel:${order.userId.phone}`}>{order.userId.phone}</a></p>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );

}
