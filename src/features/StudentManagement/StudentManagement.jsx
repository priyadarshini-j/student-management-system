import React, { useEffect, useState } from "react";
import "./StudentManagement.css";
import Header from "./Header/Header";
import StudentList from "./StudentList/StudentList";
import StudentForm from "./StudentForm/StudentForm";

function StudentManagement() {

    const [studentList, setStudentList] = useState([]);
    const [studentGrade, setStudentGrade] = useState("");
    const [studentGender, setStudentGender] = useState("");
    const [studentDataEdited, setStudentDataEdited] = useState(null);
    const [searchStudentName, setSearchStudentName] = useState("");

    useEffect(() => {
        getStudentData();

    }, [])

    const getStudentData = () => {
        fetch("http://localhost:3001/students",
            {
                method: "GET",
                headers: {
                    "content-type": "application/json"
                }
            })
            .then(response => response.json())
            .then(response => {
                setStudentList(response);
            })

    }
    const onStudentSelectGrade = (grade) => {
        setStudentGrade(grade);
    };

    const onStudentSelectGender = (gender) => {
        setStudentGender(gender);
    }
    const filterStudent = studentList.filter((student) => {
        const getGrade = studentGrade === "" || student.grade === studentGrade;
        const getGender = studentGender === "" || student.gender === studentGender;
        const searchMatch = student.name.toLowerCase().includes(searchStudentName.toLowerCase());
        return (getGrade && getGender) && searchMatch;
    })

    const editStudent = (student) => {
        setStudentDataEdited(student);
    }

    const addStudent = async (student) => {
        let newStudentList = [...studentList];
        newStudentList.push(student);
        // setStudentList(newStudentList);
        await fetch("http://localhost:3001/students",
            {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(student)

            })
        getStudentData();
    }


    const updateStudent = async (student) => {
        await fetch(`http://localhost:3001/students/${student.id}`,
            {
                method: "PUT",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(student)

            })
        getStudentData();

    }

    const deleteStudent = async (id) => {
        await fetch(`http://localhost:3001/students/${id}`,
            {
                method: "DELETE",
                headers: {
                    "content-type": "application/json"
                }

            })
        getStudentData();


    }

    return <div className="body-container">
        <Header searchStudentName={searchStudentName}
            setSearchStudentName={setSearchStudentName}
        />

        <div className="main-student-container">
            <StudentList studentList={studentList}
                onStudentSelectGrade={onStudentSelectGrade}
                onStudentSelectGender={onStudentSelectGender}
                editStudent={editStudent}
                deleteStudent={deleteStudent}
                studentList={filterStudent}
                totalStudent={studentList.length}


            />
            <StudentForm studentDataEdited={studentDataEdited}
                addStudent={addStudent}
                updateStudent={updateStudent}
            />

        </div>

    </div>

}
export default StudentManagement;