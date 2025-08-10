import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from './firebase';
import { useNavigate } from 'react-router-dom';
import { setDoc, doc } from 'firebase/firestore';
import './Recruiter.css'; // Import CSS file

function Recruiter() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [skillsRequired, setSkillsRequired] = useState('');
  const [stipendOffer, setStipendOffer] = useState('');
  const [duration, setDuration] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleAuth = async () => {
    try {
      setErrorMessage('');

      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        if (!companyName || !jobTitle || !jobDescription || !skillsRequired || !stipendOffer || !duration) {
          setErrorMessage('Please fill in all job details.');
          return;
        }

        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const recruiterId = userCredential.user.uid;

        await setDoc(doc(db, 'recruiters', recruiterId), {
          companyName,
          email,
        });

        await setDoc(doc(db, 'jobs', recruiterId), {
          recruiterId,
          companyName,
          jobTitle,
          jobDescription,
          skillsRequired,
          stipendOffer,
          duration,
          email,
        });
      }

      navigate('/recruiter-dashboard');
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="recruiter-container">
      <h1 className="title">{isLogin ? 'Login' : 'Register'} as a Recruiter</h1>

      <div className="form-container">
        {!isLogin && (
          <>
            <input type="text" placeholder="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
            <input type="text" placeholder="Job Title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} required />
            <textarea placeholder="Job Description" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} required />
            <input type="text" placeholder="Skills Required" value={skillsRequired} onChange={(e) => setSkillsRequired(e.target.value)} required />
            <input type="text" placeholder="Stipend Offer" value={stipendOffer} onChange={(e) => setStipendOffer(e.target.value)} required />
            <input type="text" placeholder="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} required />
          </>
        )}

        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <button className="auth-button" onClick={handleAuth}>{isLogin ? 'Login' : 'Register'}</button>
        <button className="switch-button" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Switch to Register' : 'Switch to Login'}
        </button>
      </div>
    </div>
  );
}

export default Recruiter;
