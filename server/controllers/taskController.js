const db = require("../config/db");

const createTask = (req, res) => {

    const {
        description,
        created_by,
        assigned_to,
        deadline
    } = req.body;

    if (!description || description.trim() === "") {
        return res.status(400).json({
            message: "Description is required"
        });
    }

    if (!deadline) {
        return res.status(400).json({
            message: "Deadline is required"
        });
    }

    const query = `
        INSERT INTO tasks
        (
            description,
            created_by,
            assigned_to,
            deadline
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        query,
        [
            description,
            created_by,
            assigned_to,
            deadline
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.status(201).json({
                message: "Task Created Successfully"
            });
        }
    );
};

const getAllTasks = (req, res) => {

    const query = `
        SELECT * FROM tasks
    `;

    db.query(query, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.status(200).json(result);
    });
};

const acceptTask = (req, res) => {

    const { id } = req.params;

    const query = `
        UPDATE tasks
        SET
        status = 'accepted',
        accepted_at = NOW()
        WHERE id = ?
    `;

    db.query(query, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.status(200).json({
            message: "Task Accepted"
        });
    });
};

const rejectTask = (req, res) => {

    const { id } = req.params;

    const { rejection_reason } = req.body;

    const query = `
        UPDATE tasks
        SET
        status = 'rejected',
        rejection_reason = ?
        WHERE id = ?
    `;

    db.query(query, [rejection_reason, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.status(200).json({
            message: "Task Rejected"
        });
    });
};

const completeTask = (req, res) => {

    const { id } = req.params;

    const query = `
        UPDATE tasks
        SET
        status = 'completed',
        completed_at = NOW()
        WHERE id = ?
    `;

    db.query(query, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.status(200).json({
            message: "Task Completed"
        });
    });
};

const deleteTask = (req, res) => {

    const { id } = req.params;

    const checkQuery = `
        SELECT status
        FROM tasks
        WHERE id = ?
    `;

    db.query(checkQuery, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Task Not Found"
            });
        }

        if (result[0].status !== "submitted") {
            return res.status(400).json({
                message:
                    "Only submitted tasks can be deleted"
            });
        }

        const deleteQuery = `
            DELETE FROM tasks
            WHERE id = ?
        `;

        db.query(
            deleteQuery,
            [id],
            (err, deleteResult) => {

                if (err) {
                    return res.status(500).json({
                        message: "Database Error"
                    });
                }

                res.status(200).json({
                    message: "Task Deleted Successfully"
                });
            }
        );
    });
};

module.exports = {
    createTask,
    getAllTasks,
    acceptTask,
    rejectTask,
    completeTask,
    deleteTask
};