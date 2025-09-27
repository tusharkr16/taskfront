"use client"
import React, { useState, useEffect } from 'react';

import { Plus, Users, Search, Filter } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { CreateStudentRequest, Student } from '@/types';
import { studentsApi } from '@/services/api';
import { StudentCard } from '@/components/students/StudentsCard';
import { StudentModal } from '@/components/students/StudentsModel';
import { DeleteConfirmModal } from '@/components/students/DeleteConfirmModal';
import { StudentForm } from '@/components/students/StudentsForm';

export default function Dashboard() {
  const { user, token } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  
  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const canEdit = user?.role === 'educator' || user?.role === 'admin';

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm, gradeFilter]);

  const fetchStudents = async () => {
    if (!token) return;
    
    try {
      setError('');
      const data = await studentsApi.getAll(token);
      setStudents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch students');
    } finally {
      setIsLoading(false);
    }
  };

  const filterStudents = () => {
    let filtered = students;

    if (searchTerm) {
      filtered = filtered.filter(student =>
        `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.notes.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (gradeFilter) {
      filtered = filtered.filter(student => student.grade === gradeFilter);
    }

    setFilteredStudents(filtered);
  };

  const handleCreateStudent = async (data: CreateStudentRequest) => {
    if (!token) return;
    
    setFormLoading(true);
    try {
      const newStudent = await studentsApi.create(data, token);
      setStudents(prev => [...prev, newStudent]);
      setFormModalOpen(false);
    } catch (err) {
      throw err;
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateStudent = async (data: CreateStudentRequest) => {
    if (!token || !selectedStudent) return;
    
    setFormLoading(true);
    try {
      const updatedStudent = await studentsApi.update(selectedStudent._id, data, token);
      setStudents(prev => prev.map(s => s._id === selectedStudent._id ? updatedStudent : s));
      setFormModalOpen(false);
      setSelectedStudent(null);
    } catch (err) {
      throw err;
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteStudent = async () => {
    if (!token || !selectedStudent) return;
    
    setFormLoading(true);
    try {
      await studentsApi.delete(selectedStudent._id, token);
      setStudents(prev => prev.filter(s => s._id !== selectedStudent._id));
      setDeleteModalOpen(false);
      setSelectedStudent(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete student');
    } finally {
      setFormLoading(false);
    }
  };

  const openViewModal = (student: Student) => {
    setSelectedStudent(student);
    setViewModalOpen(true);
  };

  const openEditModal = (student: Student) => {
    setSelectedStudent(student);
    setFormModalOpen(true);
  };

  const openDeleteModal = (student: Student) => {
    setSelectedStudent(student);
    setDeleteModalOpen(true);
  };

  const openCreateModal = () => {
    setSelectedStudent(null);
    setFormModalOpen(true);
  };

const uniqueGrades = [...new Set(students.map((s: Student) => s.grade))].sort((a, b) => parseInt(a) - parseInt(b));

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-64">
//         <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//       </div>
//     );
//   }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <Users className="h-8 w-8 text-blue-600" />
            <span>Students</span>
          </h1>
          <p className="text-gray-600 mt-1">
            Manage student information and records
          </p>
        </div>

        {canEdit && (
          <button
            onClick={openCreateModal}
            className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-emerald-600 transition-all duration-200 flex items-center space-x-2 shadow-lg"
          >
            <Plus className="h-5 w-5" />
            <span>Add Student</span>
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          {error}
        </div>
      )}

      {/* Search and Filter */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search students by name or notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
          <div className="lg:w-48">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">All Grades</option>
                {uniqueGrades.map(grade => (
                  <option key={grade} value={grade}>Grade {grade}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Students Grid */}
      {filteredStudents.length === 0 ? (
        <div className="text-center py-16">
          <Users className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-500 mb-2">
            {students.length === 0 ? 'No students found' : 'No students match your search'}
          </h3>
          <p className="text-gray-400 mb-6">
            {students.length === 0 
              ? 'Get started by adding your first student'
              : 'Try adjusting your search criteria'
            }
          </p>
          {canEdit && students.length === 0 && (
            <button
              onClick={openCreateModal}
              className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-emerald-600 transition-all duration-200 inline-flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Your First Student</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map(student => (
            <StudentCard
              key={student._id}
              student={student}
              onView={openViewModal}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
              canEdit={canEdit}
            />
          ))}
        </div>
      )}

      {/* Results Count */}
      {filteredStudents.length > 0 && (
        <div className="text-center text-gray-600">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      )}

      {/* Modals */}
      <StudentModal
        student={selectedStudent}
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
      />

      <StudentForm
        student={selectedStudent}
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setSelectedStudent(null);
        }}
        onSave={selectedStudent ? handleUpdateStudent : handleCreateStudent}
        isLoading={formLoading}
      />

      <DeleteConfirmModal
        student={selectedStudent}
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedStudent(null);
        }}
        onConfirm={handleDeleteStudent}
        isLoading={formLoading}
      />
    </div>
  );
}

