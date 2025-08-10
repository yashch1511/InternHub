import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from './firebase';
import { useNavigate } from 'react-router-dom';
import { setDoc, doc } from 'firebase/firestore';
import './Candidate.css';

function Candidate() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [education, setEducation] = useState('');
  const [degree, setDegree] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleAuth = async () => {
    try {
      setError('');
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'candidates', userCredential.user.uid), {
          fullName,
          email,
          githubLink,
          education,
          degree
        });
      }
      navigate('/candidate-dashboard');
    } catch (err) {
      setError('Authentication failed. Please check your credentials.');
    }
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>{isLogin ? 'Login' : 'Register'} as a Candidate</h2>

        {error && <p className="error-message">{error}</p>}

        {!isLogin && (
          <>
            <div className="input-group">
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              <label>Full Name</label>
            </div>

            <div className="input-group">
              <input type="text" value={githubLink} onChange={(e) => setGithubLink(e.target.value)} required />
              <label>GitHub Link</label>
            </div>

            <div className="input-group">
              <input type="text" value={education} onChange={(e) => setEducation(e.target.value)} required />
              <label>Education</label>
            </div>

            <div className="input-group">
              <input type="text" value={degree} onChange={(e) => setDegree(e.target.value)} required />
              <label>Degree</label>
            </div>
          </>
        )}

        <div className="input-group">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Email</label>
        </div>

        <div className="input-group">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <label>Password</label>
        </div>

        <button className="auth-btn" onClick={handleAuth}>
          {isLogin ? 'Login' : 'Register'}
        </button>

        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Don’t have an account? Register' : 'Already have an account? Login'}
        </p>
      </div>
    </div>
  );
}

export default Candidate;
