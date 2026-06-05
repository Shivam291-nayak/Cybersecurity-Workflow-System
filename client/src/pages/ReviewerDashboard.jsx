import React, { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

function ReviewerDashboard() {

    const [tasks, setTasks] = useState([]);
    const [reason, setReason] = useState("");

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const response = await api.get("/tasks");

            setTasks(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed To Load Tasks");
        }
    };

    const acceptTask = async (id) => {

        try {

            await api.post(`/tasks/accept/${id}`);

            alert("Task Accepted");

            fetchTasks();

        } catch (error) {

            console.log(error);

            alert("Failed To Accept Task");
        }
    };

    const rejectTask = async (id) => {

        if (!reason.trim()) {
            alert("Enter Rejection Reason");
            return;
        }

        try {

            await api.post(`/tasks/reject/${id}`, {
                rejection_reason: reason
            });

            alert("Task Rejected");

            setReason("");

            fetchTasks();

        } catch (error) {

            console.log(error);

            alert("Failed To Reject Task");
        }
    };

    return (
        <div>
            <Navbar />

            <h1>Reviewer Dashboard</h1>
            <div className="dashboard-card">

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Created By</th>
                        <th>Assigned To</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {tasks.map((task) => (

                        <tr key={task.id}>

                            <td>{task.id}</td>

                            <td>{task.description}</td>

                            <td><StatusBadge status={task.status} /></td>

                            <td>{task.created_by}</td>

                            <td>{task.assigned_to}</td>

                            <td>

                                {task.status === "submitted" && (
                                    <>
                                        <button
                                            className="accept-btn"
                                            onClick={() =>
                                                acceptTask(task.id)
                                            }
                                        >
                                            Accept
                                        </button>

                                        <br />
                                        <br />

                                        <input
                                            type="text"
                                            placeholder="Reason"
                                            value={reason}
                                            onChange={(e) =>
                                                setReason(
                                                    e.target.value
                                                )
                                            }
                                        />

                                        <button
                                            className="reject-btn"
                                            onClick={() =>
                                                rejectTask(task.id)
                                            }
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            </div>
        </div>
    );
}

export default ReviewerDashboard;