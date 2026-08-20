import React, { useEffect, useState } from "react";
import "./StudentForm.css";

function StudentForm({ studentDataEdited, addStudent, updateStudent }) {

    const [id, setId] = useState("")
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [grade, setGrade] = useState("");
    const [gender, setGender] = useState("");

    useEffect(() => {
        if (studentDataEdited) {
            setId(studentDataEdited.id);
            setName(studentDataEdited.name);
            setEmail(studentDataEdited.email);
            setGrade(studentDataEdited.grade);
            setGender(studentDataEdited.gender);
        }
    }, [studentDataEdited]);


    const handleSubmit = (e) => {
        e.preventDefault();
        const student = {
            name,
            email,
            grade,
            gender
        }
        addStudent(student);

    }
    const handleUpdate = (e) => {
        e.preventDefault();
        const student = {
            id,
            name,
            email,
            grade,
            gender
        }
        updateStudent(student);

    }

    return <div className="student-form-container">
        <form>{
            studentDataEdited ? (<div style={{ fontWeight: 700, fontSize: "20px" }}>Update Registred Student</div>)
             :
            <div style={{ fontWeight: 700, fontSize: "20px" }}>Add New Student</div>
            }
            
            <div style={{ marginTop: "10px" }}>Register a new Student into the System Database </div>
            <div className="student-input-data">
                FULLNAME
                <div><input className="input-data"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="e.g Priyadharshini">
                </input></div>
                EMAIL ADDRESS
                <div ><input className="input-data"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="e.g priya@gmail.com">
                </input></div>
            </div>
            <div className="student-drop-down">
                <div style={{ width: "100%" }}>
                    <span>GRADE</span>
                    <select className="grade-drop-down"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                    >
                        <option>All Grades</option>
                        <option value="10">Grade 10</option>
                        <option value="11">Grade 11</option>
                        <option value="12">Grade 12</option>
                    </select>
                </div>

                <div style={{ width: "100%" }}>
                    <span>GENDER</span>
                    <select className="grade-drop-down"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                    >
                        <option>All Genders</option>
                        <option>Female</option>
                        <option>Male</option>
                        <option>Others</option>
                    </select>

                </div>

            </div>
            <div className="register-button">
                {
                    studentDataEdited ? (<button className="button" onClick={handleUpdate}>
                        Update Student</button>)
                        : (<button className="button" onClick={handleSubmit}>
                            Register Student</button>)
                }

                <button className="button" style={{ backgroundColor: "#eff4f8", color: "black" }}>Clear Student</button>
            </div>
        </form>


    </div>


}

export default StudentForm;