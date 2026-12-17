// backend/server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Local JSON file path (No external database required)
const DATA_FILE = path.join(__dirname, 'data.json');

const TEAM_MEMBERS = [
  { id: 'm1', name: 'Ananya Sen', role: 'Cultural Secretary & Vocal Faculty' },
  { id: 'm2', name: 'Debashish Roy', role: 'Senior Tabla & Percussion Guru' },
  { id: 'm3', name: 'Priya Chatterjee', role: 'Examination Controller' },
  { id: 'm4', name: 'Soumya Ghosh', role: 'Stage & Acoustic Coordinator' },
  { id: 'm5', name: 'Ritwik Das', role: 'Admin & Digital Portal Lead' }
];

const INITIAL_DATA = {
  projects: [
    {
      id: 'p1',
      name: 'Annual Sangeet Sammelan 2026',
      category: 'Cultural Events',
      lead: 'Ananya Sen',
      startDate: '2026-11-01',
      deadline: '2026-12-28',
      description: 'Flagship 3-day classical vocal, instrumental, and Kathak festival featuring guest maestros and senior students at Rabindra Bhavan.'
    },
    {
      id: 'p2',
      name: 'Winter Diploma Practical Exams',
      category: 'Academic & Exams',
      lead: 'Priya Chatterjee',
      startDate: '2026-11-15',
      deadline: '2026-12-22',
      description: 'End-of-year practical and theory examinations for Prarambhik to Visharad students across Vocal, Sitar, Tabla, and Dance.'
    },
    {
      id: 'p3',
      name: 'Hindustani Classical Vocal Workshop',
      category: 'Workshops & Seminars',
      lead: 'Debashish Roy',
      startDate: '2026-12-01',
      deadline: '2027-01-10',
      description: 'Intensive 5-day workshop on Raag Yaman, Tala structures, and voice culture led by visiting artists from Kolkata.'
    },
    {
      id: 'p4',
      name: 'Student Portal & Certificate Digitization',
      category: 'Administration & IT',
      lead: 'Ritwik Das',
      startDate: '2026-11-10',
      deadline: '2026-12-20',
      description: 'Digitizing 2026 exam mark sheets, QR-verified diplomas, and online admission records for all Kendra branches.'
    }
  ],
  tasks: [
    {
      id: 't1',
      title: 'Finalize Auditorium Sound & Acoustic Setup',
      projectId: 'p1',
      assignee: 'Soumya Ghosh',
      startDate: '2026-12-05',
      deadline: '2026-12-14',
      priority: 'Urgent',
      status: 'In Progress',
      notes: 'Confirm condenser mic placements for Sarod and Tabla accompaniment.'
    },
    {
      id: 't2',
      title: 'Publish Practical Exam Viva Roll Numbers',
      projectId: 'p2',
      assignee: 'Priya Chatterjee',
      startDate: '2026-12-01',
      deadline: '2026-12-12',
      priority: 'High',
      status: 'Under Review',
      notes: 'Cross-check batch timings for 140 registered candidates.'
    },
    {
      id: 't3',
      title: 'Confirm Guest Maestro Travel & Hospitality',
      projectId: 'p1',
      assignee: 'Ananya Sen',
      startDate: '2026-11-20',
      deadline: '2026-12-10',
      priority: 'High',
      status: 'Completed',
      notes: 'Flight tickets and guest house rooms confirmed.'
    },
    {
      id: 't4',
      title: 'Design Souvenir Brochure & Artist Profiles',
      projectId: 'p1',
      assignee: 'Ritwik Das',
      startDate: '2026-12-08',
      deadline: '2026-12-19',
      priority: 'Medium',
      status: 'Under Review',
      notes: 'Awaiting final foreword message from the Principal.'
    },
    {
      id: 't5',
      title: 'Prepare Tabla & Tanpura Tuning Schedule',
      projectId: 'p2',
      assignee: 'Debashish Roy',
      startDate: '2026-12-10',
      deadline: '2026-12-18',
      priority: 'High',
      status: 'In Progress',
      notes: 'Assign 2 accompanists per examination hall.'
    },
    {
      id: 't6',
      title: 'Print Adjudicator Evaluation Rubrics',
      projectId: 'p2',
      assignee: 'Priya Chatterjee',
      startDate: '2026-12-02',
      deadline: '2026-12-11',
      priority: 'Medium',
      status: 'Completed',
      notes: '200 sets printed and sealed.'
    },
    {
      id: 't7',
      title: 'Open Workshop Registration Desk & Flyers',
      projectId: 'p3',
      assignee: 'Ananya Sen',
      startDate: '2026-12-12',
      deadline: '2026-12-24',
      priority: 'Medium',
      status: 'In Progress',
      notes: '62 students enrolled so far.'
    },
    {
      id: 't8',
      title: 'Compile Raag Notation Handouts (PDF)',
      projectId: 'p3',
      assignee: 'Debashish Roy',
      startDate: '2026-12-15',
      deadline: '2026-12-29',
      priority: 'Low',
      status: 'To Do',
      notes: 'Include Bhatkhande notation for Vilambit & Drut Bandish.'
    },
    {
      id: 't9',
      title: 'Upload 2026 Student Roll Database',
      projectId: 'p4',
      assignee: 'Ritwik Das',
      startDate: '2026-11-25',
      deadline: '2026-12-08',
      priority: 'High',
      status: 'Completed',
      notes: 'All 480 student records verified.'
    },
    {
      id: 't10',
      title: 'Test QR Code Verification on Sample Certificates',
      projectId: 'p4',
      assignee: 'Soumya Ghosh',
      startDate: '2026-12-14',
      deadline: '2026-12-20',
      priority: 'Urgent',
      status: 'To Do',
      notes: 'Verify mobile scan speed before batch printing.'
    }
  ],
  updates: [
    {
      id: 'u1',
      author: 'Priya Chatterjee',
      projectId: 'p2',
      type: 'Review Request',
      message: 'Practical exam roll numbers for Vocal & Kathak batches are compiled. Requesting final sign-off before notice board display.',
      timestamp: '17 Dec 2026, 10:15 AM'
    },
    {
      id: 'u2',
      author: 'Soumya Ghosh',
      projectId: 'p1',
      type: 'Progress Update',
      message: 'Stage lighting vendor inspected Rabindra Bhavan today. Acoustic monitor layout will be finalized by tomorrow afternoon.',
      timestamp: '16 Dec 2026, 05:40 PM'
    },
    {
      id: 'u3',
      author: 'Ananya Sen',
      projectId: 'p1',
      type: 'Milestone Reached',
      message: 'Confirmed inaugural Saraswati Vandana ensemble with 18 senior students. Daily rehearsals scheduled at 4:30 PM.',
      timestamp: '15 Dec 2026, 02:20 PM'
    },
    {
      id: 'u4',
      author: 'Ritwik Das',
      projectId: 'p4',
      type: 'Progress Update',
      message: 'Digital certificate template with Suro Bharati embossed seal is ready for QR verification testing.',
      timestamp: '14 Dec 2026, 11:30 AM'
    }
  ],
  documents: [
    {
      id: 'd1',
      title: 'Sammelan_2026_Stage_Schedule.pdf',
      projectId: 'p1',
      type: 'PDF Schedule',
      uploader: 'Ananya Sen',
      date: '2026-12-12',
      summary: 'Minute-by-minute performance lineup for Day 1, Day 2, and Day 3 including green room call times and stage changeover slots.'
    },
    {
      id: 'd2',
      title: 'Auditorium_Sound_Budget_2026.xlsx',
      projectId: 'p1',
      type: 'Budget Sheet (XLSX)',
      uploader: 'Soumya Ghosh',
      date: '2026-12-10',
      summary: 'Approved quotation breakdown for PA system, stage monitors, wireless lapel microphones, and generator backup.'
    },
    {
      id: 'd3',
      title: 'Winter_Practical_Exam_Syllabus_Guidelines.pdf',
      projectId: 'p2',
      type: 'Syllabus / Circular',
      uploader: 'Priya Chatterjee',
      date: '2026-11-28',
      summary: 'Official examination circular detailing Raag choices, Taal demonstrations, and viva-voce weightage for Prarambhik to Visharad.'
    },
    {
      id: 'd4',
      title: 'Raag_Yaman_Bandish_Notation_Pack.pdf',
      projectId: 'p3',
      type: 'Notation / Script',
      uploader: 'Debashish Roy',
      date: '2026-12-14',
      summary: 'Swaralipi notations for Chota Khayal in Teentaal and Tarana compositions prepared for workshop participants.'
    },
    {
      id: 'd5',
      title: 'Digital_Diploma_Verification_SOP.pdf',
      projectId: 'p4',
      type: 'Vendor Contract',
      uploader: 'Ritwik Das',
      date: '2026-12-05',
      summary: 'Standard operating procedure for generating unique student QR hashes and archiving annual examination results.'
    }
  ]
};

// Load data from data.json or create it on first run
function readStore() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

// Save updated data to data.json
function writeStore(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

let store = readStore();

// --- API ENDPOINTS ---
app.get('/api/bootstrap', (req, res) => {
  res.json({ ...store, teamMembers: TEAM_MEMBERS });
});

app.post('/api/projects', (req, res) => {
  const newProj = { id: 'p' + Date.now(), ...req.body };
  store.projects.push(newProj);
  writeStore(store);
  res.status(201).json(newProj);
});

app.post('/api/tasks', (req, res) => {
  const newTask = { id: 't' + Date.now(), ...req.body };
  store.tasks.unshift(newTask);
  writeStore(store);
  res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  store.tasks = store.tasks.map(t => (t.id === id ? { ...t, ...req.body } : t));
  writeStore(store);
  res.json({ success: true });
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  store.tasks = store.tasks.filter(t => t.id !== id);
  writeStore(store);
  res.json({ success: true });
});

app.delete('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  store.projects = store.projects.filter(p => p.id !== id);
  store.tasks = store.tasks.filter(t => t.projectId !== id);
  store.updates = store.updates.filter(u => u.projectId !== id);
  store.documents = store.documents.filter(d => d.projectId !== id);
  writeStore(store);
  res.json({ success: true });
});

app.post('/api/updates', (req, res) => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const newUpdate = {
    id: 'u' + Date.now(),
    timestamp: `17 Dec 2026, ${timeStr}`,
    ...req.body
  };
  store.updates.unshift(newUpdate);
  writeStore(store);
  res.status(201).json(newUpdate);
});

app.post('/api/documents', (req, res) => {
  const newDoc = {
    id: 'd' + Date.now(),
    date: '2026-12-17',
    ...req.body
  };
  store.documents.unshift(newDoc);
  writeStore(store);
  res.status(201).json(newDoc);
});

app.post('/api/reset', (req, res) => {
  store = JSON.parse(JSON.stringify(INITIAL_DATA));
  writeStore(store);
  res.json({ ...store, teamMembers: TEAM_MEMBERS });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Suro Bharati Backend running on http://localhost:${PORT}`));