// src/App.js
import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const addStudent = (student) => {
    if (editingStudent) {
      // Update existing student
      setStudents(students.map(s => s.id === editingStudent.id ? student : s));
      setEditingStudent(null);
    } else {
      // Add new student
      setStudents([...students, { ...student, id: Date.now() }]);
    }
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const editStudent = (student) => {
    setEditingStudent(student);
  };

  const cancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">Student Management</h1>
        <div className="app-subtitle">Track and manage student records</div>
      </div>
      <div className="content-wrapper">
        <StudentForm
          onSubmit={addStudent}
          editData={editingStudent}
          onCancel={cancelEdit}
        />
        <StudentList
          students={students}
          onDelete={deleteStudent}
          onEdit={editStudent}
        />
      </div>
    </div>
  );
}

export default App;