// src/data.js
export const sampleAgencies = [
  {
    id: 1000,
    agencyName: "Tech Solutions",
    agencyType: "IT",
    contactPersonName: "Alice Johnson",
    phoneNumber: "9876543210",
    email: "alice@techsolutions.com",
  },
  {
    id: 2000,
    agencyName: "Secure Services",
    agencyType: "Security",
    contactPersonName: "Robert King",
    phoneNumber: "9123456780",
    email: "robert@secureservices.com",
  },
  {
    id: 3000,
    agencyName: "Clean & Shine",
    agencyType: "Housekeeping",
    contactPersonName: "Mary White",
    phoneNumber: "9988776655",
    email: "mary@cleanandshine.com",
  },
];

export const sampleEmployees = [
  // === Tech Solutions (IT) ===
  {
    id: 101,
    name: "John Doe",
    gender: "M",
    phone: "9876543210",
    address: "123 Main Street, New York, USA",
    role: "Software Engineer",
    salary: 75000,
    agencyId: 1000,
    attendance: [
      {
        date: "2025-09-06",
        status: "Absent",
        timeIn: "--",
        timeOut: "--",
        workHours: 0,
        fn: "Absent",
        an: "Absent",
      },
    ],
  },
  {
    id: 102,
    name: "Emily Smith",
    gender: "F",
    phone: "9876501234",
    address: "45 Park Avenue, Boston, USA",
    role: "Project Manager",
    salary: 90000,
    agencyId: 1000,
    attendance: [
      {
        date: "2025-09-06",
        status: "Present",
        timeIn: "09:15 AM",
        timeOut: "06:00 PM",
        workHours: 8.75,
        fn: "Present",
        an: "Present",
      },
    ],
  },

  // === Secure Services (Security) ===
  {
    id: 201,
    name: "Mark Lee",
    gender: "M",
    phone: "9876001111",
    address: "12 Park Street, Delhi, India",
    role: "Security Guard",
    salary: 25000,
    agencyId: 2000,
    attendance: [
      {
        date: "2025-09-06",
        status: "Present",
        timeIn: "08:00 AM",
        timeOut: "08:00 PM",
        workHours: 12,
        fn: "Present",
        an: "Present",
      },
    ],
  },
  {
    id: 202,
    name: "Rajesh Kumar",
    gender: "M",
    phone: "9876002222",
    address: "56 MG Road, Bangalore, India",
    role: "Supervisor",
    salary: 40000,
    agencyId: 2000,
    attendance: [
      {
        date: "2025-09-06",
        status: "Absent",
        timeIn: "--",
        timeOut: "--",
        workHours: 0,
        fn: "Absent",
        an: "Absent",
      },
    ],
  },

  // === Clean & Shine (Housekeeping) ===
  {
    id: 301,
    name: "Priya Sharma",
    gender: "F",
    phone: "9876003333",
    address: "78 Green Lane, Mumbai, India",
    role: "Housekeeper",
    salary: 20000,
    agencyId: 3000,
    attendance: [
      {
        date: "2025-09-06",
        status: "Present",
        timeIn: "09:00 AM",
        timeOut: "05:00 PM",
        workHours: 8,
        fn: "Present",
        an: "Present",
      },
    ],
  },
  {
    id: 302,
    name: "Arjun Patel",
    gender: "M",
    phone: "9876004444",
    address: "90 Sunrise Apartments, Pune, India",
    role: "Janitor",
    salary: 18000,
    agencyId: 3000,
    attendance: [
      {
        date: "2025-09-06",
        status: "Absent",
        timeIn: "--",
        timeOut: "--",
        workHours: 0,
        fn: "Absent",
        an: "Absent",
      },
    ],
  },
];
