import React, { useEffect, useState } from "react";
import api from "../../api";
import "../../styles/upgrade.css";

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = async () => {
        try {
            setLoading(true);

            const res = await api.get("/orders");

            setOrders(res.data.orders || []);
        } catch (error) {
            console.error(
                "Load Orders Error:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const cancel = async (id) => {
        try {
            await api.put(`/orders/${id}/cancel`);

            await load();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to cancel"
            );
        }
    };

    if (loading) {
        return (
            <div className="upgrade-page">
                <div className="upgrade-card">
                    Loading orders...
                </div>
            </div>
        );
    }

    return (
        <div className="upgrade-page">

            <div className="upgrade-head">

                <h1>
                    My Orders
                </h1>

                <button onClick={load}>
                    Refresh
                </button>

            </div>

            {!orders.length ? (
                <div className="upgrade-card">
                    No orders yet.
                </div>
            ) : (
                orders.map((order) => (

                    <div
                        className="upgrade-card order-card"
                        key={order._id}
                    >

                        <div>
                            <h3>
                                {order.foodPartner?.name ||
                                    "Restaurant"}
                            </h3>

                            <p>
                                {new Date(
                                    order.createdAt
                                ).toLocaleString("en-IN")}
                            </p>
                        </div>

                        <span
                            className={`status ${order.status}`}
                        >
                            {order.status}
                        </span>

                        <p>
                            {order.foodItems?.map(
                                (item, index) => (
                                    <span
                                        key={
                                            item.food?._id ||
                                            index
                                        }
                                    >
                                        {item.food?.name ||
                                            "Food Item"}{" "}
                                        × {item.quantity}
                                        &nbsp;
                                    </span>
                                )
                            )}
                        </p>

                        <h3>
                            ₹
                            {Number(
                                order.totalAmount || 0
                            ).toFixed(2)}
                        </h3>

                        <div className="timeline">

                            {[
                                "pending",
                                "confirmed",
                                "preparing",
                                "ready",
                                "completed",
                            ].map((status) => {

                                const statuses = [
                                    "pending",
                                    "confirmed",
                                    "preparing",
                                    "ready",
                                    "completed",
                                ];

                                const currentIndex =
                                    statuses.indexOf(
                                        order.status
                                    );

                                const statusIndex =
                                    statuses.indexOf(
                                        status
                                    );

                                const isDone =
                                    order.status !==
                                        "cancelled" &&
                                    currentIndex >=
                                        statusIndex;

                                return (
                                    <span
                                        key={status}
                                        className={
                                            isDone
                                                ? "done"
                                                : ""
                                        }
                                    >
                                        {status}
                                    </span>
                                );
                            })}

                        </div>

                        {order.status === "pending" && (
                            <button
                                onClick={() =>
                                    cancel(order._id)
                                }
                            >
                                Cancel Order
                            </button>
                        )}

                    </div>

                ))
            )}

        </div>
    );
}