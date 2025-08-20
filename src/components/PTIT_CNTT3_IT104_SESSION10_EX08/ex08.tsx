import React from "react";

interface User {
    id: number;
    name: string;
    birthDate: string;
    gender: string;
    address: string;
}

const users: User[] = [
    { id: 1, name: "Quydz", birthDate: "1/1/2000", gender: "Nam", address: "New York" },
    { id: 2, name: "Qudyz2", birthDate: "1/2/2000", gender: "Nam", address: "London" }
];

export default function PTIT_CNTT03_IT104_Session12_Bai07() {
    return (
        <div style={{ padding: "24px", fontFamily: "Arial, sans-serif" }}>
            <h1 style={{ textAlign: "center", marginBottom: "20px", fontWeight: "bold" }}>
                Danh sách người dùng
            </h1>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    borderRadius: "8px",
                    overflow: "hidden",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                    border: "1px solid #ddd"
                }}
            >
                <thead style={{ backgroundColor: "#f5f5f5", color: "#333", textAlign: "left" }}>
                    <tr>
                        <th style={{ padding: "12px 16px" }}>STT</th>
                        <th style={{ padding: "12px 16px" }}>Họ và tên</th>
                        <th style={{ padding: "12px 16px" }}>Ngày sinh</th>
                        <th style={{ padding: "12px 16px" }}>Giới tính</th>
                        <th style={{ padding: "12px 16px" }}>Địa chỉ</th>
                        <th style={{ padding: "12px 16px", textAlign: "center" }}>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr
                            key={user.id}
                            style={{ borderBottom: "1px solid #ddd", cursor: "pointer", transition: "0.3s" }}
                            onMouseOver={e => (e.currentTarget.style.backgroundColor = "#f9f9f9")}
                            onMouseOut={e => (e.currentTarget.style.backgroundColor = "white")}
                        >
                            <td style={{ padding: "12px 16px" }}>{index + 1}</td>
                            <td style={{ padding: "12px 16px" }}>{user.name}</td>
                            <td style={{ padding: "12px 16px" }}>{user.birthDate}</td>
                            <td style={{ padding: "12px 16px" }}>{user.gender}</td>
                            <td style={{ padding: "12px 16px" }}>{user.address}</td>
                            <td style={{ padding: "12px 16px", textAlign: "center" }}>
                                <button
                                    style={{
                                        padding: "6px 12px",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                        background: "white",
                                        cursor: "pointer",
                                        marginRight: "6px",
                                        transition: "0.2s"
                                    }}
                                    onMouseOver={e => (e.currentTarget.style.backgroundColor = "#f0f0f0")}
                                    onMouseOut={e => (e.currentTarget.style.backgroundColor = "white")}
                                >
                                    Sửa
                                </button>
                                <button
                                    style={{
                                        padding: "6px 12px",
                                        border: "none",
                                        borderRadius: "4px",
                                        background: "#e53e3e",
                                        color: "white",
                                        cursor: "pointer",
                                        transition: "0.2s"
                                    }}
                                    onMouseOver={e => (e.currentTarget.style.backgroundColor = "#c53030")}
                                    onMouseOut={e => (e.currentTarget.style.backgroundColor = "#e53e3e")}
                                >
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
