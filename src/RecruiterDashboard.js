import React, { useState, useEffect } from 'react';
import { db, auth } from './firebase';
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  updateDoc,
} from 'firebase/firestore';
import emailjs from 'emailjs-com';
import './RecruiterDashboard.css';

function RecruiterDashboard() {
  const [applications, setApplications] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        setErrorMessage('You must be logged in as a recruiter.');
        setLoading(false);
        return;
      }

      try {
        const recruiterRef = doc(db, 'recruiters', user.uid);
        const recruiterSnap = await getDoc(recruiterRef);

        if (!recruiterSnap.exists()) {
          setErrorMessage('Access denied. Only recruiters can access this dashboard.');
          setLoading(false);
          return;
        }

        const applicationsQuery = query(
          collection(db, 'applications'),
          where('recruiterId', '==', user.uid)
        );

        const snapshot = await getDocs(applicationsQuery);
        const appList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setApplications(appList);
        setErrorMessage(''); // clear old errors if any
      } catch (error) {
        console.error('Error while fetching applications:', error);
        setErrorMessage(`Unable to fetch applications: ${error.message}`);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleHire = async (applicationId, candidateEmail, candidateName) => {
    try {
      await updateDoc(doc(db, 'applications', applicationId), {
        status: 'hired',
      });

      sendHireEmail(candidateEmail, candidateName);

      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId ? { ...app, status: 'hired' } : app
        )
      );
      alert('Sent mail to candidate successfully!');
    } catch (error) {
      console.error('Error hiring candidate:', error);
      setErrorMessage('An error occurred while hiring the candidate.');
    }
  };

  const sendHireEmail = (candidateEmail, candidateName) => {
    const emailParams = {
      name: candidateName || 'Candidate',
      email: candidateEmail || 'test@example.com',
      message:
        'You have been selected for the next round! The details of the next round will be sent to you soon.',
      title: 'Next Round Confirmation',
    };

    emailjs
      .send(
        'service_vg0oqpc',
        'template_oxefadu',
        emailParams,
        'MVXUhxnjw3qq5YYK4'
      )
      .then((response) => {
        console.log('Email sent:', response);
      })
      .catch((error) => {
        console.error('Error sending email:', error);
      });
  };

  if (loading) {
    return <p className="loading-message">Loading applications...</p>;
  }

  return (
    <div className="recruiter-dashboard">
      <h1 className="dashboard-title">Recruiter Dashboard</h1>

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {!errorMessage && applications.length === 0 ? (
        <p className="error-message">No one has applied yet.</p>
      ) : (
        <div className="application-list">
          {applications.map((application) => (
            <div key={application.id} className="application-card">
              <h3>{application.jobTitle}</h3>
              <p><strong>Candidate:</strong> {application.fullName}</p>
              <p><strong>Email:</strong> {application.email}</p>
              <p><strong>Education:</strong> {application.education}</p>
              <button
                className={`hire-button ${application.status === 'hired' ? 'selected' : ''}`}
                onClick={() =>
                  handleHire(application.id, application.email, application.fullName)
                }
                disabled={application.status === 'hired'}
              >
                {application.status === 'hired' ? 'Selected' : 'Select'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecruiterDashboard;
