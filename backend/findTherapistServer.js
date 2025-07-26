const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Enable CORS
app.use(cors());
app.use(express.json());

// Serve images from the 'Images' folder
app.use('/Images', express.static(path.join(__dirname, 'Images')));

const therapists = [
  {
    id: 1,
    name: 'Dr. Meera Sharma',
    specialization: 'Stress, Trauma Therapy',
    location: 'Delhi, India',
    email: 'meera.sharma@example.com',
    image: 'http://localhost:5000/Images/therapist/female_doc_1.jfif', 
  },
  {
    id: 2,
    name: 'Arjun Kapoor',
    specialization: 'Adolescent Mental Health',
    location: 'Bangalore, India',
    email: 'arjun.k@example.com',
    image: 'http://localhost:5000/Images/therapist/doctor_2.jfif',
  },
  {
    id: 3,
    name: 'Dr. Aisha Khan',
    specialization: 'Anxiety, Relationship Therapy',
    location: 'Mumbai, India',
    email: 'aisha.khan@example.com',
    image: 'http://localhost:5000/Images/therapist/female_doc_2.jfif',
  }
];

// API to fetch therapists
app.get('/api/therapists', (req, res) => {
  res.json(therapists);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
