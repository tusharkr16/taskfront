import { User, Student, AuthResponse, LoginRequest, RegisterRequest, CreateStudentRequest } from '../types';

import Cookies from "js-cookie";

const API_BASE_URL = '/api';


let mockUsers: (User & { password: string })[] = [
  {
    id: '64f123abcde1234567',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'educator'
  },
  {
    id: '64f123abcde1234568',
    name: 'Jane Admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  }
];

let mockStudents: Student[] = [
  {
    _id: '64f124abcd56789012',
    firstName: 'Alice',
    lastName: 'Johnson',
    dob: '2005-03-15',
    grade: '11',
    notes: 'Excellent student with strong math skills'
  },
  {
    _id: '64f124abcd56789013',
    firstName: 'Bob',
    lastName: 'Smith',
    dob: '2006-07-22',
    grade: '10',
    notes: 'Creative student, excels in arts'
  },
  {
    _id: '64f124abcd56789014',
    firstName: 'Carol',
    lastName: 'Davis',
    dob: '2005-11-08',
    grade: '11',
    notes: 'Strong leadership qualities'
  },
  {
    _id: '64f124abcd56789015',
    firstName: 'David',
    lastName: 'Wilson',
    dob: '2006-01-30',
    grade: '10',
    notes: 'Needs improvement in science subjects'
  }
];


const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


const generateToken = (user: User): string => {
  return `mock_jwt_${user.id}_${Date.now()}`;
};


const validateToken = (token: string): User | null => {
  const stored = localStorage.getItem('auth_token');
  const storedUser = localStorage.getItem('auth_user');
  
  if (stored === token && storedUser) {
    try {
      return JSON.parse(storedUser);
    } catch {
      return null;
    }
  }
  return null;
};

export const authApi = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
  const response = await fetch('https://taskbackendd-ecea.onrender.com/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  if (response.status === 409) {
    throw new Error('Email already registered');
  }

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Registration failed');
  }

  const result = await response.json();
  const { token, user } = result;

  localStorage.setItem('auth_token', token);
  localStorage.setItem('auth_user', JSON.stringify(user));
  Cookies.set("token", JSON.stringify(token), { expires: user });

  return { token, user };
},


  async login(data: LoginRequest): Promise<AuthResponse> {
  const response = await fetch('https://taskbackendd-ecea.onrender.com/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errData = await response.json();
    throw new Error(errData.message || 'Login failed');
  }

  const result = await response.json();

  const { token, user } = result;

  const expiresIn3Hours = new Date(new Date().getTime() + 3 * 60 * 60 * 1000);
  localStorage.setItem('auth_token', token);
  localStorage.setItem('auth_user', JSON.stringify(user));
Cookies.set("token", JSON.stringify(token), { expires: expiresIn3Hours });

  return { token, user };
}

};

export const studentsApi = {
// studentsApi.getAll()
async getAll(token: string): Promise<Student[]> {
  const response = await fetch('https://taskbackendd-ecea.onrender.com/api/students/data', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch students');
  }

  const json = await response.json();
  console.log(json, "Full response from backend"); // Debug

  if (!Array.isArray(json.items)) {
    throw new Error('Invalid response format: expected items array');
  }

  return json.items; 
}

,

//   async getById(id: string, token: string): Promise<Student> {
//     await delay(300);
    
//     const user = validateToken(token);
//     if (!user) {
//       throw new Error('Unauthorized');
//     }
    
//     const student = mockStudents.find(s => s._id === id);
//     if (!student) {
//       throw new Error('Student not found');
//     }
    
//     return student;
//   },

//   async create(data: CreateStudentRequest, token: string): Promise<Student> {
//     await delay(500);
    
//     const user = validateToken(token);
//     if (!user || (user.role !== 'educator' && user.role !== 'admin')) {
//       throw new Error('Forbidden: Insufficient permissions');
//     }
    
//     const newStudent: Student = {
//       _id: `64f124abcd${Date.now()}`,
//       ...data
//     };
    
//     mockStudents.push(newStudent);
    
//     return newStudent;
//   },
async create(data: CreateStudentRequest, token: string): Promise<Student> {
  const response = await fetch('https://taskbackendd-ecea.onrender.com/api/students', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to create student');
  }

  const student: Student = await response.json();
  return student;
}
,
  async update(id: string, data: CreateStudentRequest, token: string): Promise<Student> {
    await delay(500);
    
    const user = validateToken(token);
    if (!user || (user.role !== 'educator' && user.role !== 'admin')) {
      throw new Error('Forbidden: Insufficient permissions');
    }
    
    const index = mockStudents.findIndex(s => s._id === id);
    if (index === -1) {
      throw new Error('Student not found');
    }
    
    const updatedStudent: Student = {
      _id: id,
      ...data
    };
    
    mockStudents[index] = updatedStudent;
    
    return updatedStudent;
  },

  async delete(id: string, token: string): Promise<{ message: string }> {
    await delay(500);
    
    const user = validateToken(token);
    if (!user || (user.role !== 'educator' && user.role !== 'admin')) {
      throw new Error('Forbidden: Insufficient permissions');
    }
    
    const index = mockStudents.findIndex(s => s._id === id);
    if (index === -1) {
      throw new Error('Student not found');
    }
    
    mockStudents.splice(index, 1);
    
    return { message: 'Student deleted successfully' };
  }
};