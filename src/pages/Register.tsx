import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
  const { register } = useAuth();
  const history = useHistory();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const createAccount = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await register(name, email, password);
      history.push('/');
    } catch (requestError) {
      setError('We could not create your account. Check the details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={createAccount}>
        <p className="eyebrow">Start your career workspace</p>
        <h1>Create an account</h1>
        {error && <div className="form-error">{error}</div>}
        <label><span>Full name</span><input value={name} onChange={(event) => setName(event.target.value)} required /></label>
        <label><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label><span>Password</span><input type="password" minLength={12} value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Creating account...' : 'Create account'}</button>
        <p>Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </section>
  );
};

export default Register;
