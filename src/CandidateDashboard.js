import React, { useState, useEffect } from 'react';
import { db, auth } from './firebase';
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  getDoc,
  doc
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import './CandidateDashboard.css';

function CandidateDashboard() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [candidateDetails, setCandidateDetails] = useState({});
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setErrorMessage('User not logged in.');
        return;
      }

      try {
        const candidateDocRef = doc(db, 'candidates', user.uid);
        const candidateDocSnap = await getDoc(candidateDocRef);

        if (!candidateDocSnap.exists()) {
          setErrorMessage('Access denied: Only candidates can access this page.');
          return;
        }

        const candidateData = candidateDocSnap.data();
        setCurrentUser(user);
        setCandidateDetails(candidateData);

        // Fetch jobs
        const jobsSnapshot = await getDocs(collection(db, 'jobs'));
        const jobsList = jobsSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setJobs(jobsList);
        setFilteredJobs(jobsList);

        // Fetch applications
        const appliedJobsQuery = query(
          collection(db, 'applications'),
          where('candidateId', '==', user.uid)
        );
        const appliedJobsSnapshot = await getDocs(appliedJobsQuery);
        setAppliedJobs(appliedJobsSnapshot.docs.map((doc) => doc.data().jobId));

      } catch (error) {
        console.error('Error during candidate setup:', error);
        setErrorMessage('An error occurred while loading data.');
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredJobs(jobs);
    } else {
      setFilteredJobs(
        jobs.filter((job) =>
          job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.skillsRequired.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, jobs]);

  const handleApply = async (job) => {
    if (!currentUser || !candidateDetails.fullName || !candidateDetails.email) {
      alert('Only authenticated candidates can apply.');
      return;
    }

    if (!job || !job.id) {
      alert('Invalid job data.');
      return;
    }

    if (appliedJobs.includes(job.id)) {
      alert('You have already applied to this job.');
      return;
    }

    try {
      const jobSnap = await getDoc(doc(db, 'jobs', job.id));
      if (!jobSnap.exists()) {
        throw new Error('Job not found in Firestore.');
      }

      const jobData = jobSnap.data();
      if (!jobData.recruiterId) {
        throw new Error('Recruiter ID missing in job data.');
      }

      const applicationData = {
        jobId: job.id,
        jobTitle: job.jobTitle,
        recruiterId: jobData.recruiterId,
        candidateId: currentUser.uid,
        fullName: candidateDetails.fullName || '',
        email: candidateDetails.email || '',
        degree: candidateDetails.degree || '',
        education: candidateDetails.education || '',
        githubLink: candidateDetails.githubLink || '',
        appliedAt: new Date(),
      };

      await addDoc(collection(db, 'applications'), applicationData);
      setAppliedJobs((prev) => [...prev, job.id]);
      alert('Applied successfully!');
    } catch (error) {
      console.error('Error applying:', error);
      alert('An error occurred while applying. Please try again.');
    }
  };

  return (
    <div className="dashboard-container1">
      <p className="candidate-name">Welcome, {candidateDetails.fullName}       <i class="fa-solid fa-user white-user-icon"></i>
</p>
      <div className="dashboard-container">
        
        <div className="search-bar">
  <input
    type="text"
    placeholder="Search job title.../filter"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  <i class="fa-solid fa-magnifying-glass"></i>
</div>
        

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        {filteredJobs.length === 0 ? (
          <p className="no-jobs">No jobs found.</p>
        ) : (
          <div className="job-list">
            {filteredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <h3>{job.jobTitle}</h3>
                <p className="company">{job.companyName}</p>
                <p><strong>Job Description:</strong> {job.jobDescription}</p>
                <p><strong>Skills Required:</strong> {job.skillsRequired}</p>
                <p><strong>Stipend:</strong> {job.stipendOffer}</p>
                <p><strong>Duration:</strong> {job.duration}</p>
                <button
                  className={`apply-btn ${appliedJobs.includes(job.id) ? 'applied' : ''}`}
                  onClick={() => handleApply(job)}
                  disabled={appliedJobs.includes(job.id)}
                >
                  {appliedJobs.includes(job.id) ? 'Applied' : 'Apply'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CandidateDashboard;
