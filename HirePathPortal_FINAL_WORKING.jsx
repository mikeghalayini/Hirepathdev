import React, { useState, useEffect } from 'react';
import { Calendar, Users, TrendingUp, Bell, FileText, BarChart3, CheckCircle, X, Plus, Edit, Trash2, Building, Briefcase, UserPlus, Settings, Clock, Target, Activity, AlertCircle, MessageSquare, Save, Upload } from 'lucide-react';

// ==================== DATA STRUCTURES ====================

const INITIAL_DATA = {
  users: {
    admin1: { id: 'admin1', role: 'admin', name: 'HirePath Admin', email: 'admin@hirepath.com' },
    master1: { id: 'master1', role: 'master', name: 'John Executive', email: 'john@acmecorp.com', clientId: 'client1', companyName: 'Acme Corp', contactNumber: '555-1000' },
    sub1: { id: 'sub1', role: 'sub', name: 'Sarah Manager', email: 'sarah@acmecorp.com', clientId: 'client1', managerId: 'sub1', companyName: 'Acme Corp', contactNumber: '555-1001' },
    sub2: { id: 'sub2', role: 'sub', name: 'Mike Manager', email: 'mike@acmecorp.com', clientId: 'client1', managerId: 'sub2', companyName: 'Acme Corp', contactNumber: '555-1002' }
  },
  clients: {
    client1: { id: 'client1', name: 'Acme Corp', masterUser: 'master1', subUsers: ['sub1', 'sub2'], companyName: 'Acme Corporation', contactEmail: 'contact@acmecorp.com', contactNumber: '555-1000' }
  },
  sprints: {
    sprint1: { 
      id: 'sprint1', 
      name: 'Sprint 1 - Acme Corp - Cybersecurity', 
      clientId: 'client1', 
      assignedTo: 'sub1', 
      startDate: '2025-11-03', 
      endDate: '2025-11-14', 
      positions: ['pos1', 'pos2'] 
    },
    sprint2: { 
      id: 'sprint2', 
      name: 'Sprint 2 - Acme Corp - Cloud Engineering', 
      clientId: 'client1', 
      assignedTo: 'sub2', 
      startDate: '2025-11-03', 
      endDate: '2025-11-14', 
      positions: ['pos3'] 
    }
  },
  positions: {
    pos1: { 
      id: 'pos1', 
      title: 'Senior Security Engineer', 
      sprintId: 'sprint1', 
      description: 'Lead security initiatives and architecture design for federal programs.', 
      requirements: 'TS/SCI clearance required, 8+ years in security architecture', 
      salaryRange: '$140K - $180K' 
    },
    pos2: { 
      id: 'pos2', 
      title: 'Penetration Tester', 
      sprintId: 'sprint1', 
      description: 'Conduct security assessments and penetration testing', 
      requirements: 'Secret clearance, OSCP certification, 5+ years experience', 
      salaryRange: '$120K - $150K' 
    },
    pos3: { 
      id: 'pos3', 
      title: 'Cloud Solutions Architect', 
      sprintId: 'sprint2', 
      description: 'Design and implement enterprise cloud infrastructure', 
      requirements: 'AWS/Azure certifications, 7+ years experience', 
      salaryRange: '$150K - $190K' 
    }
  },
  candidates: {
    c1: { 
      id: 'c1', 
      name: 'Alice Johnson', 
      email: 'alice@email.com', 
      phone: '555-0101', 
      positionId: 'pos1', 
      sprintId: 'sprint1', 
      stage: 'submitted', 
      day: '2025-11-03', 
      skills: 'CISSP, Security Architecture, Zero Trust', 
      clearance: 'TS/SCI', 
      availability: '2 weeks', 
      phoneScreenNotes: 'Strong technical background, excellent communication.',
      resumeUrl: 'alice_resume.pdf',
      comments: [],
      stageHistory: [
        { stage: 'submitted', timestamp: '2025-11-03T09:00:00', by: 'admin1', byName: 'HirePath Admin' }
      ] 
    },
    c2: { 
      id: 'c2', 
      name: 'Bob Smith', 
      email: 'bob@email.com', 
      phone: '555-0102', 
      positionId: 'pos1', 
      sprintId: 'sprint1', 
      stage: 'interview_requested', 
      day: '2025-11-04', 
      skills: 'Penetration Testing, Security Operations', 
      clearance: 'Secret', 
      availability: 'Immediate', 
      phoneScreenNotes: 'Great cultural fit, proven track record',
      resumeUrl: 'bob_resume.pdf',
      comments: [],
      stageHistory: [
        { stage: 'submitted', timestamp: '2025-11-03T10:00:00', by: 'admin1', byName: 'HirePath Admin' },
        { stage: 'interview_requested', timestamp: '2025-11-04T14:30:00', by: 'sub1', byName: 'Sarah Manager' }
      ] 
    },
    c3: { 
      id: 'c3', 
      name: 'Carol Davis', 
      email: 'carol@email.com', 
      phone: '555-0103', 
      positionId: 'pos1', 
      sprintId: 'sprint1', 
      stage: 'interview_scheduled', 
      day: '2025-11-13', 
      skills: 'Network Security, Firewalls, IDS/IPS', 
      clearance: 'TS/SCI', 
      availability: '3 weeks', 
      phoneScreenNotes: 'Technical expert, leadership potential',
      resumeUrl: 'carol_resume.pdf',
      comments: [],
      stageHistory: [
        { stage: 'submitted', timestamp: '2025-11-04T11:00:00', by: 'admin1', byName: 'HirePath Admin' },
        { stage: 'interview_requested', timestamp: '2025-11-05T09:00:00', by: 'sub1', byName: 'Sarah Manager' },
        { stage: 'interview_scheduled', timestamp: '2025-11-05T11:00:00', by: 'admin1', byName: 'HirePath Admin' }
      ] 
    },
    c7: { 
      id: 'c7', 
      name: 'Grace Lee', 
      email: 'grace@email.com', 
      phone: '555-0107', 
      positionId: 'pos3', 
      sprintId: 'sprint2', 
      stage: 'submitted', 
      day: '2025-11-03', 
      skills: 'AWS, Kubernetes, Terraform, Docker', 
      clearance: 'None', 
      availability: '2 weeks', 
      phoneScreenNotes: 'Strong cloud architecture experience',
      resumeUrl: 'grace_resume.pdf',
      comments: [],
      stageHistory: [
        { stage: 'submitted', timestamp: '2025-11-03T09:00:00', by: 'admin1', byName: 'HirePath Admin' }
      ] 
    }
  },
  notifications: [
    { id: 'n1', type: 'interview_requested', candidateId: 'c2', candidateName: 'Bob Smith', positionTitle: 'Senior Security Engineer', userId: 'admin1', read: false, timestamp: '2025-11-04T14:30:00' }
  ]
};

const STAGES = {
  submitted: { label: 'Submitted', color: 'bg-gray-400', textColor: 'text-white' },
  interview_requested: { label: 'Interview Requested', color: 'bg-yellow-400', textColor: 'text-gray-900' },
  interview_scheduled: { label: 'Interview Scheduled', color: 'bg-blue-500', textColor: 'text-white' },
  rejected: { label: 'Rejected', color: 'bg-red-500', textColor: 'text-white' },
  offer_extended: { label: 'Offer Extended', color: 'bg-green-500', textColor: 'text-white' },
  offer_accepted: { label: 'Offer Accepted', color: 'bg-green-700', textColor: 'text-white' },
  hired: { label: 'Hired', color: 'bg-green-900', textColor: 'text-white' }
};

// Helper function to generate business days between two dates (FIXED)
const getBusinessDays = (startDate, endDate) => {
  const days = [];
  const current = new Date(startDate + 'T00:00:00'); // Add time to prevent timezone issues
  const end = new Date(endDate + 'T00:00:00');
  
  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Skip weekends
      const year = current.getFullYear();
      const month = String(current.getMonth() + 1).padStart(2, '0');
      const day = String(current.getDate()).padStart(2, '0');
      days.push(`${year}-${month}-${day}`);
    }
    current.setDate(current.getDate() + 1);
  }
  
  return days;
};

const getDayLabel = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

const isToday = (dateStr) => {
  const today = new Date().toISOString().split('T')[0];
  return dateStr === today;
};

export default function HirePathPortal() {
  const [currentUser, setCurrentUser] = useState(INITIAL_DATA.users.admin1);
  const [candidates, setCandidates] = useState(INITIAL_DATA.candidates);
  const [positions, setPositions] = useState(INITIAL_DATA.positions);
  const [sprints, setSprints] = useState(INITIAL_DATA.sprints);
  const [clients, setClients] = useState(INITIAL_DATA.clients);
  const [users, setUsers] = useState(INITIAL_DATA.users);
  const [notifications, setNotifications] = useState(INITIAL_DATA.notifications);
  const [showNotifications, setShowNotifications] = useState(false);
  const [draggedCandidate, setDraggedCandidate] = useState(null);
  const [view, setView] = useState('sprint');
  const [selectedSprint, setSelectedSprint] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [adminView, setAdminView] = useState('clients');
  const [newComment, setNewComment] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [addModalType, setAddModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const getVisibleSprints = () => {
    const sprintArray = Object.values(sprints);
    if (currentUser.role === 'admin') return sprintArray;
    if (currentUser.role === 'master') return sprintArray.filter(s => s.clientId === currentUser.clientId);
    if (currentUser.role === 'sub') return sprintArray.filter(s => s.assignedTo === currentUser.id);
    return [];
  };

  const visibleSprints = getVisibleSprints();

  useEffect(() => {
    const visible = getVisibleSprints();
    if (visible.length > 0) {
      setSelectedSprint(visible[0]);
    } else {
      setSelectedSprint(null);
    }
  }, [currentUser.id]);

  const sprintDays = selectedSprint ? getBusinessDays(selectedSprint.startDate, selectedSprint.endDate) : [];
  const sprintCandidates = selectedSprint ? Object.values(candidates).filter(c => c.sprintId === selectedSprint.id) : [];
  const positionsInSprint = selectedSprint ? selectedSprint.positions.map(pId => positions[pId]).filter(Boolean) : [];

  // DRAG AND DROP HANDLERS
  const handleDragStart = (candidate) => {
    setDraggedCandidate(candidate);
  };

  const handleDrop = (day) => {
    if (!draggedCandidate) return;
    setCandidates(prev => ({
      ...prev,
      [draggedCandidate.id]: { ...prev[draggedCandidate.id], day }
    }));
    setDraggedCandidate(null);
  };

  // Update candidate stage with notifications (FIXED)
  const updateCandidateStage = (candidateId, newStage, reason = '') => {
    setCandidates(prev => {
      const candidate = prev[candidateId];
      const newHistory = [...candidate.stageHistory, {
        stage: newStage,
        timestamp: new Date().toISOString(),
        by: currentUser.id,
        byName: currentUser.name,
        ...(reason && { reason })
      }];
      
      const updated = {
        ...prev,
        [candidateId]: {
          ...candidate,
          stage: newStage,
          stageHistory: newHistory,
          ...(reason && { rejectionReason: reason })
        }
      };

      // FIXED: Send notification to the sprint manager
      const sprint = sprints[candidate.sprintId];
      if (sprint && sprint.assignedTo) {
        const managerId = sprint.assignedTo;
        const position = positions[candidate.positionId];
        
        // Create notification for the assigned manager
        const newNotification = {
          id: `n${Date.now()}`,
          type: newStage,
          candidateId: candidate.id,
          candidateName: candidate.name,
          positionTitle: position?.title || 'Unknown Position',
          userId: managerId,
          read: false,
          timestamp: new Date().toISOString()
        };
        
        setNotifications(prev => [newNotification, ...prev]);
        
        // Also notify admin if action was taken by client
        if (currentUser.role !== 'admin') {
          const adminNotification = {
            id: `n${Date.now() + 1}`,
            type: newStage,
            candidateId: candidate.id,
            candidateName: candidate.name,
            positionTitle: position?.title || 'Unknown Position',
            userId: 'admin1',
            read: false,
            timestamp: new Date().toISOString()
          };
          setNotifications(prev => [adminNotification, ...prev]);
        }
        
        // Send email notification (simulated)
        const manager = users[managerId];
        if (manager && manager.email) {
          console.log(`Email notification sent to ${manager.email} about ${candidate.name} - ${newStage}`);
        }
      }
      
      // Update selected candidate if it's open
      if (selectedCandidate && selectedCandidate.id === candidateId) {
        setSelectedCandidate(updated[candidateId]);
      }

      return updated;
    });
  };

  const addComment = (candidateId, commentText) => {
    if (!commentText.trim()) return;
    
    const newCommentObj = {
      id: `comment${Date.now()}`,
      text: commentText,
      by: currentUser.name,
      timestamp: new Date().toISOString()
    };
    
    setCandidates(prev => {
      const updated = {
        ...prev,
        [candidateId]: {
          ...prev[candidateId],
          comments: [
            ...prev[candidateId].comments,
            newCommentObj
          ]
        }
      };
      
      // Update selected candidate immediately
      if (selectedCandidate && selectedCandidate.id === candidateId) {
        setSelectedCandidate(updated[candidateId]);
      }
      
      return updated;
    });
    
    setNewComment('');
  };

  const getUserNotifications = () => {
    return notifications.filter(n => n.userId === currentUser.id);
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => 
      n.userId === currentUser.id ? { ...n, read: true } : n
    ));
  };

  const unreadCount = getUserNotifications().filter(n => !n.read).length;

  const handleAdd = (type) => {
    setAddModalType(type);
    setEditingItem(null);
    setFormData({});
    setShowAddModal(true);
  };

  const handleEdit = (type, item) => {
    setAddModalType(type);
    setEditingItem(item);
    setFormData(item);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (addModalType === 'client') {
      // FIX #5: Validate all required fields
      if (!formData.name || !formData.companyName || !formData.contactEmail || !formData.contactNumber) {
        alert('Please fill in all required fields');
        return;
      }
      
      // FIX: Check if sub-client needs a parent company
      if (formData.role === 'sub' && !formData.clientId) {
        alert('Please select a parent company for sub-client');
        return;
      }
      
      if (editingItem) {
        setClients(prev => ({
          ...prev,
          [editingItem.id]: { ...formData }
        }));
      } else {
        // Create new user first
        const newUserId = `user${Date.now()}`;
        const role = formData.role || 'master';
        
        if (role === 'master') {
          // Create new company/client for master
          const newClientId = `client${Date.now()}`;
          
          // Create user
          const newUser = {
            id: newUserId,
            role: 'master',
            name: formData.name,
            email: formData.contactEmail,
            clientId: newClientId,
            companyName: formData.companyName,
            contactNumber: formData.contactNumber
          };
          
          // Create client
          const newClient = {
            id: newClientId,
            name: formData.companyName,
            masterUser: newUserId,
            subUsers: [],
            companyName: formData.companyName,
            contactEmail: formData.contactEmail,
            contactNumber: formData.contactNumber
          };
          
          setUsers(prev => ({ ...prev, [newUserId]: newUser }));
          setClients(prev => ({ ...prev, [newClientId]: newClient }));
          
        } else if (role === 'sub') {
          // Create sub-client/manager under existing company
          const parentClientId = formData.clientId;
          
          // Create user
          const newUser = {
            id: newUserId,
            role: 'sub',
            name: formData.name,
            email: formData.contactEmail,
            clientId: parentClientId,
            managerId: newUserId,
            companyName: formData.companyName,
            contactNumber: formData.contactNumber
          };
          
          setUsers(prev => ({ ...prev, [newUserId]: newUser }));
          
          // Add to parent client's subUsers
          setClients(prev => ({
            ...prev,
            [parentClientId]: {
              ...prev[parentClientId],
              subUsers: [...(prev[parentClientId].subUsers || []), newUserId]
            }
          }));
        }
      }
    } else if (addModalType === 'sprint') {
      if (!formData.name || !formData.clientId || !formData.assignedTo || !formData.startDate || !formData.endDate) {
        alert('Please fill in all required fields');
        return;
      }
      
      if (editingItem) {
        setSprints(prev => ({
          ...prev,
          [editingItem.id]: { ...formData }
        }));
      } else {
        const newId = `sprint${Date.now()}`;
        setSprints(prev => ({
          ...prev,
          [newId]: { ...formData, id: newId, positions: [] }
        }));
      }
    } else if (addModalType === 'position') {
      if (!formData.title || !formData.sprintId || !formData.description) {
        alert('Please fill in all required fields');
        return;
      }
      
      if (editingItem) {
        setPositions(prev => ({
          ...prev,
          [editingItem.id]: { ...formData }
        }));
      } else {
        const newId = `pos${Date.now()}`;
        const newPosition = { ...formData, id: newId };
        
        // Add position to positions state
        setPositions(prev => ({
          ...prev,
          [newId]: newPosition
        }));
        
        // Add position ID to sprint's positions array
        setSprints(prev => {
          const sprint = prev[formData.sprintId];
          if (!sprint) return prev;
          
          return {
            ...prev,
            [formData.sprintId]: {
              ...sprint,
              positions: [...(sprint.positions || []), newId]
            }
          };
        });
        
        // If this sprint is currently selected, update selectedSprint to trigger re-render
        if (selectedSprint && selectedSprint.id === formData.sprintId) {
          setSelectedSprint(prev => ({
            ...prev,
            positions: [...(prev.positions || []), newId]
          }));
        }
      }
    } else if (addModalType === 'candidate') {
      // FIX #7: Proper validation and state update
      if (!formData.name || !formData.email || !formData.positionId || !formData.sprintId) {
        alert('Please fill in all required fields');
        return;
      }
      
      if (editingItem) {
        setCandidates(prev => ({
          ...prev,
          [editingItem.id]: { ...formData }
        }));
      } else {
        const newId = `c${Date.now()}`;
        const sprint = sprints[formData.sprintId];
        const sprintStartDate = sprint?.startDate || new Date().toISOString().split('T')[0];
        
        const newCandidate = { 
          ...formData, 
          id: newId, 
          comments: [],
          stage: 'submitted',
          day: sprintStartDate,
          resumeUrl: formData.resumeUrl || `${formData.name.replace(/\s+/g, '_')}_resume.pdf`,
          stageHistory: [{
            stage: 'submitted',
            timestamp: new Date().toISOString(),
            by: currentUser.id,
            byName: currentUser.name
          }]
        };
        
        setCandidates(prev => ({
          ...prev,
          [newId]: newCandidate
        }));
        
        // FIX #3: Send notification to sprint manager when candidate is added
        if (sprint && sprint.assignedTo) {
          const managerId = sprint.assignedTo;
          const position = positions[formData.positionId];
          
          const newNotification = {
            id: `n${Date.now()}`,
            type: 'submitted',
            candidateId: newId,
            candidateName: formData.name,
            positionTitle: position?.title || 'Unknown Position',
            userId: managerId,
            read: false,
            timestamp: new Date().toISOString()
          };
          
          setNotifications(prev => [newNotification, ...prev]);
          
          // Log email notification
          const manager = users[managerId];
          if (manager && manager.email) {
            console.log(`Email notification sent to ${manager.email} about new candidate ${formData.name} - submitted`);
          }
        }
      }
    }
    
    setShowAddModal(false);
    setFormData({});
    setEditingItem(null);
  };

  const deleteClient = (id) => {
    if (confirm('Delete this client?')) {
      setClients(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }
  };

  const deleteSprint = (id) => {
    if (confirm('Delete this sprint?')) {
      setSprints(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }
  };

  const deletePosition = (id) => {
    if (confirm('Delete this position?')) {
      setPositions(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }
  };

  const deleteCandidate = (id) => {
    if (confirm('Delete this candidate?')) {
      setCandidates(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }
  };

  // Handle resume file upload (FIX #6)
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        resumeFile: file,
        resumeUrl: file.name
      }));
    }
  };

  // KPI CALCULATIONS
  const calculateKPIs = () => {
    if (!selectedSprint) return {
      submissions: 0, interviews: 0, offers: 0, hires: 0,
      tfr: 0, tts: 0, tto: 0, tth: 0, ttd: 0,
      interviewConversion: 0, offerAcceptance: 0, fillRate: 0, velocity: 0, pipelineHealth: 0
    };

    const sprintCands = Object.values(candidates).filter(c => c.sprintId === selectedSprint.id);
    
    let submissions = 0, interviews = 0, offers = 0, hires = 0;
    let tfrSum = 0, tfrCount = 0;
    let ttsSum = 0, ttsCount = 0;
    let ttoSum = 0, ttoCount = 0;
    let tthSum = 0, tthCount = 0;
    let ttdSum = 0, ttdCount = 0;

    const getTimeDiff = (start, end) => {
      return Math.round((new Date(end) - new Date(start)) / (1000 * 60 * 60));
    };

    sprintCands.forEach(cand => {
      const history = cand.stageHistory || [];
      
      if (history.some(h => h.stage === 'submitted')) submissions++;
      if (history.some(h => ['interview_requested', 'interview_scheduled'].includes(h.stage))) interviews++;
      if (history.some(h => h.stage === 'offer_extended')) offers++;
      if (history.some(h => h.stage === 'hired')) hires++;

      const submit = history.find(h => h.stage === 'submitted');
      const firstResponse = history.find(h => h.stage === 'interview_requested');
      if (submit && firstResponse) {
        tfrSum += getTimeDiff(submit.timestamp, firstResponse.timestamp);
        tfrCount++;
      }

      const interviewSched = history.find(h => h.stage === 'interview_scheduled');
      if (firstResponse && interviewSched) {
        ttsSum += getTimeDiff(firstResponse.timestamp, interviewSched.timestamp);
        ttsCount++;
      }

      const offer = history.find(h => h.stage === 'offer_extended');
      if (interviewSched && offer) {
        ttoSum += getTimeDiff(interviewSched.timestamp, offer.timestamp);
        ttoCount++;
      }

      const hire = history.find(h => h.stage === 'hired');
      if (offer && hire) {
        tthSum += getTimeDiff(offer.timestamp, hire.timestamp);
        tthCount++;
      }

      const decision = history.find(h => ['offer_extended', 'rejected'].includes(h.stage));
      if (interviewSched && decision) {
        ttdSum += getTimeDiff(interviewSched.timestamp, decision.timestamp);
        ttdCount++;
      }
    });

    return {
      submissions, interviews, offers, hires,
      tfr: tfrCount > 0 ? Math.round(tfrSum / tfrCount) : 0,
      tts: ttsCount > 0 ? Math.round(ttsSum / ttsCount) : 0,
      tto: ttoCount > 0 ? Math.round(ttoSum / ttoCount) : 0,
      tth: tthCount > 0 ? Math.round(tthSum / tthCount) : 0,
      ttd: ttdCount > 0 ? Math.round(ttdSum / ttdCount) : 0,
      interviewConversion: interviews > 0 ? Math.round((hires / interviews) * 100) : 0,
      offerAcceptance: offers > 0 ? Math.round((hires / offers) * 100) : 0,
      fillRate: selectedSprint.positions.length > 0 ? Math.round((hires / selectedSprint.positions.length) * 100) : 0,
      velocity: Math.round((sprintCands.reduce((sum, c) => sum + c.stageHistory.length, 0) / 10) * 10) / 10,
      pipelineHealth: [
        submissions > 0 ? 20 : 0,
        interviews > 0 ? 20 : 0,
        offers > 0 ? 20 : 0,
        tfrCount > 0 && (tfrSum / tfrCount) < 24 ? 20 : tfrCount > 0 && (tfrSum / tfrCount) < 48 ? 10 : 0,
        ttsCount > 0 && (ttsSum / ttsCount) < 48 ? 20 : ttsCount > 0 && (ttsSum / ttsCount) < 72 ? 10 : 0
      ].reduce((a, b) => a + b, 0)
    };
  };

  const kpis = calculateKPIs();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-900" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">HirePath</h1>
                <p className="text-xs text-blue-200">Sprint Hiring System - Complete with All Fixes</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={currentUser.id} 
                onChange={(e) => setCurrentUser(users[e.target.value])} 
                className="bg-blue-800 text-white px-4 py-2 rounded-lg text-sm border border-blue-600"
              >
                <option value="admin1">Admin View</option>
                {Object.values(users)
                  .filter(u => u.role === 'master')
                  .map(u => (
                    <option key={u.id} value={u.id}>Master Client ({u.name} - {u.companyName || clients[u.clientId]?.companyName || 'N/A'})</option>
                  ))}
                {Object.values(users)
                  .filter(u => u.role === 'sub')
                  .map(u => (
                    <option key={u.id} value={u.id}>Sub Client ({u.name} - {u.companyName || clients[u.clientId]?.companyName || 'N/A'})</option>
                  ))}
              </select>

              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)} 
                  className="bg-blue-800 p-2 rounded-lg relative hover:bg-blue-700 transition"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 text-gray-900">
                    <div className="p-4 border-b flex items-center justify-between">
                      <h3 className="font-bold text-sm">Notifications</h3>
                      {unreadCount > 0 && (
                        <button 
                          onClick={markAllNotificationsAsRead}
                          className="text-xs text-blue-600 hover:text-blue-800"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {getUserNotifications().length === 0 ? (
                        <div className="p-4 text-center text-gray-500 text-sm">No notifications</div>
                      ) : (
                        getUserNotifications().map(notif => (
                          <div 
                            key={notif.id}
                            onClick={() => markNotificationAsRead(notif.id)}
                            className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${!notif.read ? 'bg-blue-50' : ''}`}
                          >
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 mt-1 text-yellow-500" />
                              <div className="flex-1">
                                <p className="text-sm font-medium">{STAGES[notif.type]?.label || notif.type}</p>
                                <p className="text-xs text-gray-600 mt-1">{notif.candidateName} - {notif.positionTitle}</p>
                                <p className="text-xs text-gray-400 mt-1">{new Date(notif.timestamp).toLocaleString()}</p>
                              </div>
                              {!notif.read && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="text-right">
                <p className="font-semibold text-sm">{currentUser.name}</p>
                <p className="text-xs text-blue-200 capitalize">{currentUser.role}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button 
                onClick={() => setView('sprint')} 
                className={`px-4 py-2 rounded-lg font-semibold transition ${view === 'sprint' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                Sprint Board
              </button>
              <button 
                onClick={() => setView('metrics')} 
                className={`px-4 py-2 rounded-lg font-semibold transition ${view === 'metrics' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                KPI Dashboard
              </button>
              {currentUser.role === 'admin' && (
                <button 
                  onClick={() => setView('admin')} 
                  className={`px-4 py-2 rounded-lg font-semibold transition ${view === 'admin' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
                >
                  <Settings className="w-4 h-4 inline mr-1" />
                  Admin Panel
                </button>
              )}
            </div>

            {view !== 'admin' && visibleSprints.length > 0 && (
              <div className="flex-1 max-w-md ml-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Sprint Cycle</label>
                <select 
                  value={selectedSprint?.id || ''} 
                  onChange={(e) => setSelectedSprint(visibleSprints.find(s => s.id === e.target.value))} 
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  {visibleSprints.map(sprint => (
                    <option key={sprint.id} value={sprint.id}>
                      {sprint.name} ({sprint.startDate} to {sprint.endDate})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* SPRINT BOARD WITH DRAG-DROP */}
        {view === 'sprint' && selectedSprint && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Sprint Cycle Board - Drag & Drop Candidates</h2>
              <div className="text-sm text-gray-600">
                <span className="font-semibold">Sprint Dates:</span> {selectedSprint.startDate} to {selectedSprint.endDate}
              </div>
            </div>
            
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-3 text-sm">Stage Color Legend</h3>
              <div className="flex flex-wrap gap-3">
                {Object.entries(STAGES).map(([key, stage]) => (
                  <div key={key} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${stage.color}`}></div>
                    <span className="text-xs">{stage.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {positionsInSprint.map(position => {
              const posCands = sprintCandidates.filter(c => c.positionId === position.id);
              const week1Days = sprintDays.slice(0, 5);
              const week2Days = sprintDays.slice(5, 10);
              
              return (
                <div key={position.id} className="mb-8 border rounded-lg p-4">
                  <h3 
                    onClick={() => setSelectedPosition(position)}
                    className="font-bold text-lg mb-4 bg-blue-50 p-3 rounded cursor-pointer hover:bg-blue-100 transition"
                  >
                    {position.title} ({posCands.length} candidates)
                  </h3>
                  
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    <div className="col-span-5 bg-blue-100 px-3 py-1 rounded font-semibold text-sm">Week 1</div>
                    {week1Days.map(day => {
                      const dayLabel = getDayLabel(day);
                      const todayHighlight = isToday(day);
                      
                      return (
                        <div 
                          key={day} 
                          onDragOver={(e) => e.preventDefault()} 
                          onDrop={() => handleDrop(day)} 
                          className={`border-2 border-dashed rounded-lg p-3 min-h-32 ${todayHighlight ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50'}`}
                        >
                          <div className="text-xs font-semibold mb-2 text-gray-600">{dayLabel}</div>
                          {posCands.filter(c => c.day === day).map(cand => (
                            <div 
                              key={cand.id} 
                              draggable 
                              onDragStart={() => handleDragStart(cand)} 
                              onClick={() => setSelectedCandidate(cand)} 
                              className={`p-2 rounded mb-2 cursor-move text-xs font-medium ${STAGES[cand.stage].color} ${STAGES[cand.stage].textColor} hover:opacity-80 transition`}
                            >
                              {cand.name}
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>

                  {week2Days.length > 0 && (
                    <div className="grid grid-cols-5 gap-2">
                      <div className="col-span-5 bg-blue-100 px-3 py-1 rounded font-semibold text-sm">Week 2</div>
                      {week2Days.map(day => {
                        const dayLabel = getDayLabel(day);
                        const todayHighlight = isToday(day);
                        
                        return (
                          <div 
                            key={day} 
                            onDragOver={(e) => e.preventDefault()} 
                            onDrop={() => handleDrop(day)} 
                            className={`border-2 border-dashed rounded-lg p-3 min-h-32 ${todayHighlight ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50'}`}
                          >
                            <div className="text-xs font-semibold mb-2 text-gray-600">{dayLabel}</div>
                            {posCands.filter(c => c.day === day).map(cand => (
                              <div 
                                key={cand.id} 
                                draggable 
                                onDragStart={() => handleDragStart(cand)} 
                                onClick={() => setSelectedCandidate(cand)} 
                                className={`p-2 rounded mb-2 cursor-move text-xs font-medium ${STAGES[cand.stage].color} ${STAGES[cand.stage].textColor} hover:opacity-80 transition`}
                              >
                                {cand.name}
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* KPI DASHBOARD */}
        {view === 'metrics' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-6">Sprint Performance Metrics</h2>
            
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <FileText className="w-8 h-8 text-blue-600 mb-2" />
                <div className="text-3xl font-bold text-blue-900">{kpis.submissions}</div>
                <p className="text-sm mt-2 text-gray-700">Submissions</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <Users className="w-8 h-8 text-yellow-600 mb-2" />
                <div className="text-3xl font-bold text-yellow-900">{kpis.interviews}</div>
                <p className="text-sm mt-2 text-gray-700">Interviews</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                <div className="text-3xl font-bold text-green-900">{kpis.offers}</div>
                <p className="text-sm mt-2 text-gray-700">Offers</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
                <div className="text-3xl font-bold text-purple-900">{kpis.hires}</div>
                <p className="text-sm mt-2 text-gray-700">Hires</p>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-4">Time Metrics (Hours)</h3>
            <div className="grid grid-cols-5 gap-4 mb-8">
              {[
                { label: 'TFR', value: kpis.tfr, desc: 'Time to First Response' },
                { label: 'TTS', value: kpis.tts, desc: 'Time to Schedule' },
                { label: 'TTO', value: kpis.tto, desc: 'Time to Offer' },
                { label: 'TTH', value: kpis.tth, desc: 'Time to Hire' },
                { label: 'TTD', value: kpis.ttd, desc: 'Time to Decision' }
              ].map(metric => (
                <div key={metric.label} className="bg-gray-50 p-4 rounded-lg border">
                  <Clock className="w-6 h-6 text-gray-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                  <p className="text-xs mt-2 text-gray-600">{metric.label} - {metric.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="text-lg font-bold mb-4">Conversion & Health Metrics</h3>
            <div className="grid grid-cols-5 gap-4">
              <div className="bg-indigo-50 p-4 rounded-lg border">
                <Target className="w-6 h-6 text-indigo-600 mb-2" />
                <div className="text-2xl font-bold text-indigo-900">{kpis.interviewConversion}%</div>
                <p className="text-xs mt-2 text-gray-600">Interview to Hire</p>
              </div>
              <div className="bg-teal-50 p-4 rounded-lg border">
                <CheckCircle className="w-6 h-6 text-teal-600 mb-2" />
                <div className="text-2xl font-bold text-teal-900">{kpis.offerAcceptance}%</div>
                <p className="text-xs mt-2 text-gray-600">Offer Acceptance</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg border">
                <BarChart3 className="w-6 h-6 text-orange-600 mb-2" />
                <div className="text-2xl font-bold text-orange-900">{kpis.fillRate}%</div>
                <p className="text-xs mt-2 text-gray-600">Fill Rate</p>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg border">
                <Activity className="w-6 h-6 text-pink-600 mb-2" />
                <div className="text-2xl font-bold text-pink-900">{kpis.velocity}</div>
                <p className="text-xs mt-2 text-gray-600">Velocity</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border">
                <TrendingUp className="w-6 h-6 text-green-600 mb-2" />
                <div className="text-2xl font-bold text-green-900">{kpis.pipelineHealth}</div>
                <p className="text-xs mt-2 text-gray-600">Pipeline Health</p>
              </div>
            </div>
          </div>
        )}

        {/* ADMIN PANEL */}
        {view === 'admin' && currentUser.role === 'admin' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-6">Admin Management Panel</h2>
            
            <div className="flex gap-2 mb-6 border-b pb-4">
              {[
                { id: 'clients', label: 'Clients', icon: Building },
                { id: 'sprints', label: 'Sprints', icon: Calendar },
                { id: 'positions', label: 'Positions', icon: Briefcase },
                { id: 'candidates', label: 'Candidates', icon: UserPlus }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setAdminView(tab.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${adminView === tab.id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                >
                  <tab.icon className="w-4 h-4 inline mr-1" />
                  {tab.label}
                </button>
              ))}
            </div>

            {adminView === 'clients' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Manage Clients</h3>
                  <button 
                    onClick={() => handleAdd('client')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    Add Client
                  </button>
                </div>
                <div className="space-y-3">
                  {Object.values(clients).map(client => (
                    <div key={client.id} className="border rounded-lg p-4 flex justify-between hover:bg-gray-50">
                      <div>
                        <h4 className="font-semibold">{client.name}</h4>
                        <p className="text-sm text-gray-600">Company: {client.companyName}</p>
                        <p className="text-sm text-gray-600">Email: {client.contactEmail}</p>
                        <p className="text-xs text-gray-500">Phone: {client.contactNumber}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit('client', client)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteClient(client.id)} 
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminView === 'sprints' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Manage Sprint Cycles</h3>
                  <button 
                    onClick={() => handleAdd('sprint')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    Add Sprint
                  </button>
                </div>
                <div className="space-y-3">
                  {Object.values(sprints).map(sprint => (
                    <div key={sprint.id} className="border rounded-lg p-4 flex justify-between hover:bg-gray-50">
                      <div>
                        <h4 className="font-semibold">{sprint.name}</h4>
                        <p className="text-sm text-gray-600">{sprint.startDate} to {sprint.endDate}</p>
                        <p className="text-xs text-gray-500">Assigned: {users[sprint.assignedTo]?.name}</p>
                        <p className="text-xs text-gray-500">Positions: {sprint.positions?.length || 0}/5</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit('sprint', sprint)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteSprint(sprint.id)} 
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminView === 'positions' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Manage Positions</h3>
                  <button 
                    onClick={() => handleAdd('position')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    Add Position
                  </button>
                </div>
                <div className="space-y-3">
                  {Object.values(positions).map(position => (
                    <div key={position.id} className="border rounded-lg p-4 flex justify-between hover:bg-gray-50">
                      <div>
                        <h4 className="font-semibold">{position.title}</h4>
                        <p className="text-sm text-gray-600">{position.salaryRange}</p>
                        <p className="text-xs text-gray-500">Sprint: {sprints[position.sprintId]?.name}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit('position', position)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deletePosition(position.id)} 
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminView === 'candidates' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Manage Candidates</h3>
                  <button 
                    onClick={() => handleAdd('candidate')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    Add Candidate
                  </button>
                </div>
                <div className="space-y-3">
                  {Object.values(candidates).map(candidate => (
                    <div key={candidate.id} className="border rounded-lg p-4 flex justify-between hover:bg-gray-50">
                      <div>
                        <h4 className="font-semibold">{candidate.name}</h4>
                        <p className="text-sm text-gray-600">{candidate.email}</p>
                        <div className="flex gap-2 mt-2">
                          <span className={`text-xs px-2 py-1 rounded ${STAGES[candidate.stage].color} ${STAGES[candidate.stage].textColor}`}>
                            {STAGES[candidate.stage].label}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit('candidate', candidate)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteCandidate(candidate.id)} 
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ADD/EDIT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold capitalize">{editingItem ? 'Edit' : 'Add'} {addModalType}</h2>
              <button onClick={() => setShowAddModal(false)}><X className="w-6 h-6" /></button>
            </div>
            
            <div className="space-y-4">
              {addModalType === 'client' && (
                <>
                  <input 
                    type="text" 
                    placeholder="Client Name *"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="text" 
                    placeholder="Company Name *"
                    value={formData.companyName || ''}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="email" 
                    placeholder="Contact Email *"
                    value={formData.contactEmail || ''}
                    onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="tel" 
                    placeholder="Contact Number *"
                    value={formData.contactNumber || ''}
                    onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <select
                    value={formData.role || 'master'}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="master">Master Client</option>
                    <option value="sub">Sub Client (Manager)</option>
                  </select>
                  {formData.role === 'sub' && (
                    <select
                      value={formData.clientId || ''}
                      onChange={(e) => setFormData({...formData, clientId: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg"
                    >
                      <option value="">Select Parent Company *</option>
                      {Object.values(clients).map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  )}
                </>
              )}
              
              {addModalType === 'sprint' && (
                <>
                  <input 
                    type="text" 
                    placeholder="Sprint Name *"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="date" 
                    placeholder="Start Date *"
                    value={formData.startDate || ''}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="date" 
                    placeholder="End Date *"
                    value={formData.endDate || ''}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <select
                    value={formData.clientId || ''}
                    onChange={(e) => setFormData({...formData, clientId: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="">Select Client *</option>
                    {Object.values(clients).map(c => (
                      <option key={c.id} value={c.id}>{c.companyName || c.name}</option>
                    ))}
                  </select>
                  {/* FIX #1: Manager dropdown now shows all sub-clients */}
                  <select
                    value={formData.assignedTo || ''}
                    onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="">Assign To Manager *</option>
                    {Object.values(users)
                      .filter(u => {
                        // Only show users who belong to the selected client company
                        if (!formData.clientId) return false;
                        return (u.role === 'sub' || u.role === 'master') && u.clientId === formData.clientId;
                      })
                      .map(u => (
                        <option key={u.id} value={u.id}>{u.name} ({u.role === 'master' ? 'Master' : 'Manager'})</option>
                      ))}
                  </select>
                </>
              )}
              
              {addModalType === 'position' && (
                <>
                  <input 
                    type="text" 
                    placeholder="Position Title *"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <textarea 
                    placeholder="Description *"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    rows="3"
                  />
                  <textarea 
                    placeholder="Requirements"
                    value={formData.requirements || ''}
                    onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    rows="3"
                  />
                  <input 
                    type="text" 
                    placeholder="Salary Range (e.g. $100K - $150K)"
                    value={formData.salaryRange || ''}
                    onChange={(e) => setFormData({...formData, salaryRange: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <select
                    value={formData.sprintId || ''}
                    onChange={(e) => setFormData({...formData, sprintId: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="">Select Sprint *</option>
                    {Object.values(sprints).map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </>
              )}
              
              {addModalType === 'candidate' && (
                <>
                  <input 
                    type="text" 
                    placeholder="Full Name *"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="email" 
                    placeholder="Email *"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="text" 
                    placeholder="Skills"
                    value={formData.skills || ''}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="text" 
                    placeholder="Clearance Level"
                    value={formData.clearance || ''}
                    onChange={(e) => setFormData({...formData, clearance: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input 
                    type="text" 
                    placeholder="Availability"
                    value={formData.availability || ''}
                    onChange={(e) => setFormData({...formData, availability: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <textarea 
                    placeholder="Phone Screen Notes"
                    value={formData.phoneScreenNotes || ''}
                    onChange={(e) => setFormData({...formData, phoneScreenNotes: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    rows="2"
                  />
                  <select
                    value={formData.sprintId || ''}
                    onChange={(e) => setFormData({...formData, sprintId: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="">Select Sprint *</option>
                    {Object.values(sprints).map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                  <select
                    value={formData.positionId || ''}
                    onChange={(e) => setFormData({...formData, positionId: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="">Select Position *</option>
                    {Object.values(positions)
                      .filter(p => !formData.sprintId || p.sprintId === formData.sprintId)
                      .map(p => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                  </select>
                  
                  {/* FIX #6: RESUME UPLOAD */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <label className="flex flex-col items-center cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600 mb-2">Upload Resume</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeUpload}
                        className="hidden"
                      />
                      <span className="text-xs text-blue-600">
                        {formData.resumeUrl || 'Click to select file'}
                      </span>
                    </label>
                  </div>
                </>
              )}
            </div>
            
            <div className="flex gap-2 mt-6">
              <button 
                onClick={handleSave}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANDIDATE MODAL - FIX #1: All client buttons */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedCandidate(null)}>
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedCandidate.name}</h2>
                <p className="text-sm text-gray-600">{selectedCandidate.email} | {selectedCandidate.phone}</p>
              </div>
              <button onClick={() => setSelectedCandidate(null)}><X className="w-6 h-6" /></button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Position</p>
                <p className="font-semibold">{positions[selectedCandidate.positionId]?.title}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status</p>
                <span className={`inline-block px-3 py-1 rounded text-xs font-semibold ${STAGES[selectedCandidate.stage].color} ${STAGES[selectedCandidate.stage].textColor}`}>
                  {STAGES[selectedCandidate.stage].label}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-500">Skills</p>
                <p className="font-semibold text-sm">{selectedCandidate.skills}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Clearance</p>
                <p className="font-semibold">{selectedCandidate.clearance}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Availability</p>
                <p className="font-semibold">{selectedCandidate.availability}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Resume</p>
                <a href="#" className="text-blue-600 hover:underline text-sm">{selectedCandidate.resumeUrl}</a>
              </div>
            </div>

            <div className="mb-4 bg-blue-50 p-3 rounded">
              <h3 className="font-bold text-sm mb-1">Phone Screen Notes</h3>
              <p className="text-sm">{selectedCandidate.phoneScreenNotes}</p>
            </div>

            <div className="mb-4">
              <h3 className="font-bold text-sm mb-2">Comments</h3>
              <div className="space-y-2 mb-3 max-h-32 overflow-y-auto">
                {selectedCandidate.comments.length === 0 ? (
                  <p className="text-xs text-gray-500 italic">No comments yet</p>
                ) : (
                  selectedCandidate.comments.map((comment, i) => (
                    <div key={i} className="bg-gray-50 p-2 rounded text-xs">
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">{comment.by}</span>
                        <span className="text-gray-500">{new Date(comment.timestamp).toLocaleString()}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  ))
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add comment..."
                  className="flex-1 px-3 py-2 border rounded text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && addComment(selectedCandidate.id, newComment)}
                />
                <button
                  onClick={() => addComment(selectedCandidate.id, newComment)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="font-bold text-sm mb-2">Action History</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedCandidate.stageHistory.map((h, i) => (
                  <div key={i} className="flex gap-2 text-xs bg-gray-50 p-2 rounded">
                    <div className={`w-2 h-2 rounded-full mt-1 ${STAGES[h.stage].color}`}></div>
                    <div className="flex-1">
                      <p className="font-semibold">{STAGES[h.stage].label}</p>
                      <p className="text-gray-600">{new Date(h.timestamp).toLocaleString()} by {h.byName}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FIX #1: ALL CLIENT ACTION BUTTONS */}
            <div className="flex gap-2 flex-wrap border-t pt-4">
              {(currentUser.role === 'master' || currentUser.role === 'sub') && (
                <>
                  {selectedCandidate.stage === 'submitted' && (
                    <>
                      <button 
                        onClick={() => { updateCandidateStage(selectedCandidate.id, 'interview_requested'); setSelectedCandidate(null); }}
                        className="bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                      >
                        Request Interview
                      </button>
                      <button 
                        onClick={() => {
                          const reason = prompt('Rejection reason (optional):');
                          // Allow decline even if no reason provided (user clicked OK with empty or clicked Cancel)
                          updateCandidateStage(selectedCandidate.id, 'rejected', reason || 'Declined by client'); 
                          setSelectedCandidate(null);
                        }}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                      >
                        Decline
                      </button>
                    </>
                  )}
                  {selectedCandidate.stage === 'interview_requested' && (
                    <button 
                      onClick={() => {
                        const reason = prompt('Rejection reason (optional):');
                        // Allow decline even if no reason provided
                        updateCandidateStage(selectedCandidate.id, 'rejected', reason || 'Declined by client'); 
                        setSelectedCandidate(null);
                      }}
                      className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                    >
                      Decline
                    </button>
                  )}
                  {selectedCandidate.stage === 'interview_scheduled' && (
                    <>
                      <button 
                        onClick={() => { 
                          updateCandidateStage(selectedCandidate.id, 'offer_extended'); 
                          setSelectedCandidate(null); 
                        }}
                        className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700"
                      >
                        Request Offer
                      </button>
                      <button 
                        onClick={() => {
                          const reason = prompt('Rejection reason (optional):');
                          // Allow decline even if no reason provided
                          updateCandidateStage(selectedCandidate.id, 'rejected', reason || 'Declined by client'); 
                          setSelectedCandidate(null);
                        }}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                      >
                        Decline
                      </button>
                    </>
                  )}
                </>
              )}

              {currentUser.role === 'admin' && (
                <>
                  {selectedCandidate.stage === 'submitted' && (
                    <>
                      <button 
                        onClick={() => { updateCandidateStage(selectedCandidate.id, 'interview_requested'); setSelectedCandidate(null); }}
                        className="bg-yellow-500 text-gray-900 px-3 py-2 rounded text-sm hover:bg-yellow-600"
                      >
                        Interview Requested
                      </button>
                      <button 
                        onClick={() => {
                          const reason = prompt('Rejection reason:');
                          if (reason) { updateCandidateStage(selectedCandidate.id, 'rejected', reason); setSelectedCandidate(null); }
                        }}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {selectedCandidate.stage === 'interview_requested' && (
                    <button 
                      onClick={() => { updateCandidateStage(selectedCandidate.id, 'interview_scheduled'); setSelectedCandidate(null); }}
                      className="bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      Schedule Interview
                    </button>
                  )}
                  {selectedCandidate.stage === 'interview_scheduled' && (
                    <>
                      <button 
                        onClick={() => { updateCandidateStage(selectedCandidate.id, 'offer_extended'); setSelectedCandidate(null); }}
                        className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700"
                      >
                        Extend Offer
                      </button>
                      <button 
                        onClick={() => {
                          const reason = prompt('Rejection reason:');
                          if (reason) { updateCandidateStage(selectedCandidate.id, 'rejected', reason); setSelectedCandidate(null); }
                        }}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {selectedCandidate.stage === 'offer_extended' && (
                    <>
                      <button 
                        onClick={() => { updateCandidateStage(selectedCandidate.id, 'offer_accepted'); setSelectedCandidate(null); }}
                        className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700"
                      >
                        Offer Accepted
                      </button>
                      <button 
                        onClick={() => { updateCandidateStage(selectedCandidate.id, 'rejected', 'Candidate declined'); setSelectedCandidate(null); }}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                      >
                        Declined
                      </button>
                    </>
                  )}
                  {selectedCandidate.stage === 'offer_accepted' && (
                    <button 
                      onClick={() => { updateCandidateStage(selectedCandidate.id, 'hired'); setSelectedCandidate(null); }}
                      className="bg-green-800 text-white px-3 py-2 rounded text-sm hover:bg-green-900"
                    >
                      Mark as Hired
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* POSITION MODAL */}
      {selectedPosition && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPosition(null)}>
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between mb-4">
              <h2 className="text-2xl font-bold">{selectedPosition.title}</h2>
              <button onClick={() => setSelectedPosition(null)}><X className="w-6 h-6" /></button>
            </div>
            <div className="mb-4 bg-blue-50 p-4 rounded">
              <p className="text-sm text-gray-600 mb-1">Salary Range</p>
              <p className="text-lg font-bold text-blue-900">{selectedPosition.salaryRange}</p>
            </div>
            <div className="mb-4">
              <h3 className="font-bold mb-2">Description</h3>
              <p className="text-sm text-gray-700">{selectedPosition.description}</p>
            </div>
            <div className="mb-4">
              <h3 className="font-bold mb-2">Requirements</h3>
              <p className="text-sm text-gray-700">{selectedPosition.requirements}</p>
            </div>
            <button 
              onClick={() => setSelectedPosition(null)}
              className="w-full bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
