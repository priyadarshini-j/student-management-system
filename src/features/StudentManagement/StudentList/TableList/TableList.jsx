import React from "react";
import "./TableList.css";


function TableList({ studentList, editStudent, deleteStudent, totalStudent }) {

    const getInitials = (name) => {
        let splitedName = name.split(" ");
        return splitedName[0][0] + (splitedName[1] ? splitedName[1][0] : "");

    }

    return <div className="table-container">
        <table className="student-table">
            <thead >
                <tr className="table-header">
                    <th style={{ width: "40%", textAlign: "left" }}>STUDENT</th>
                    <th style={{ textAlign: "left" }}>GRADE</th>
                    <th style={{ textAlign: "left" }}>GENDER</th>
                    <th style={{ textAlign: "center" }}>ACTIONS</th>
                </tr>
            </thead>
            <tbody className="table-body">
                {

                    studentList.map((obj) => {
                        return <tr style={{ borderBottom: "1px solid #e5e5e5" }} key={obj.id}>
                            <td className="student-name-column">
                                <div className="initial">{getInitials(obj.name)}</div>
                                <div className="name-data">
                                    <div style={{ fontWeight: 600 }}>{obj.name}</div>
                                    <div style={{ color: "#87888a" }}>{obj.email}</div>

                                </div>

                            </td>
                            <td>
                                <div className="student-grade">{obj.grade}</div>
                            </td>
                            <td>{obj.gender}</td>
                            <td>
                                <div className="student-action">
                                    <div style={{ color: "#4b6593" }}
                                        onClick={() => editStudent(obj)}>
                                        Edit</div>
                                    <div style={{ color: "Red" }} onClick={() => deleteStudent(obj.id)}> Delete</div>
                                </div>
                            </td>
                        </tr>
                    })
                }

            </tbody>
        </table>
        <footer className="student-footer">
            <div>Showing {studentList.length} of {totalStudent} Students </div>
        </footer>

    </div>

}

export default TableList;