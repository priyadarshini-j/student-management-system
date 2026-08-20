import React from "react";
import "./StudentList.css";
import TableList from "./TableList/TableList";

function StudentList({ studentList, onStudentSelectGrade, onStudentSelectGender, editStudent, deleteStudent , totalStudent}) {

    return <div className="student-list-container">
        <header className="student-header">
            <div>Student Directory</div>
            <div className="filter-container">

                <select className="drop-down" onChange={(e) => onStudentSelectGrade(e.target.value)}>
                    <option value="">All Grades</option>
                    <option value="10">Grade 10</option>
                    <option value="11">Grade 11</option>
                    <option value="12">Grade 12</option>
                </select>
                <select className="drop-down" onChange={(e) => onStudentSelectGender(e.target.value)}>
                    <option value="">All Genders</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="None">Others</option>
                </select>

            </div>

        </header>
        <TableList studentList={studentList}
            editStudent={editStudent}
            deleteStudent={deleteStudent}
            totalStudent={totalStudent}
            

        />

    </div>

}

export default StudentList;