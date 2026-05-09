import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import {
  setName,
  setPassword,
  togglePassword,
  setLoading,
  setResponseData,
  setRequestError,
  setUsernameError,
  setPasswordError,
} from '../features/user/userSlice';
import UserCard from './UserCard';

export default function User() {
  const dispatch = useDispatch();
  const { name, password, loading, isEnabledPassword, requestError, usernameError, passwordError } =
    useSelector((state) => state.user);

  const validateForm = () => {
    const trimmedName = name.trim();

    dispatch(setUsernameError(null));
    dispatch(setPasswordError(null));
    dispatch(setRequestError(null));

    if (trimmedName === '') {
      dispatch(setUsernameError('Username cannot be empty'));
      return false;
    }
    if (trimmedName.length > 20) {
      dispatch(setUsernameError('Username must be 20 characters or less'));
      return false;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{5,20}$/;
    if (!passwordRegex.test(password)) {
      dispatch(
        setPasswordError(
          'Password must be 5-20 chars, include at least one uppercase letter and one special character'
        )
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    dispatch(setLoading(true));

    try {
      const response = await axios.post(
        'https://spring-app-509070532587.asia-south1.run.app/users/save',
        { name },
        { timeout: 5000 }
      );
      dispatch(setResponseData(response.data));
    } catch (error) {
      dispatch(setRequestError(error.message || 'Request failed'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const userFormStyle = {
    display: 'flex',
    flexDirection: 'column',
    width: '300px',
    margin: '0 auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    backgroundColor: '#f9f9f9',
  };

  return (
    <div style={userFormStyle}>
      <h1>User Login</h1>
      <form onSubmit={handleSubmit}>
        <label> Username: </label>
        <input
          type="text"
          name="username"
          value={name}
          maxLength={20}
          onChange={(e) => {
            dispatch(setName(e.target.value));
            if (usernameError) dispatch(setUsernameError(null));
          }}
        />
        {name.length === 20 && (
          <p style={{ color: 'orange', margin: '4px 0 0' }}>Maximum 20 characters reached</p>
        )}
        {usernameError && (
          <p style={{ color: 'red', margin: '4px 0 0' }}>{usernameError}</p>
        )}
        <p>Username: {name}</p>

        <label htmlFor="">Password: </label>
        <input
          type="password"
          value={password}
          maxLength={20}
          onChange={(e) => {
            dispatch(setPassword(e.target.value));
            if (passwordError) dispatch(setPasswordError(null));
          }}
        />
        {password.length === 20 && (
          <p style={{ color: 'orange', margin: '4px 0 0' }}>Maximum 20 characters reached</p>
        )}
        {passwordError && (
          <p style={{ color: 'red', margin: '4px 0 0' }}>{passwordError}</p>
        )}
        <br />

        <button
          type="button"
          style={{ marginTop: '10px' }}
          onClick={() => dispatch(togglePassword())}
        >
          show/hide Password
        </button>
        <br />

        <p>Password: {isEnabledPassword ? password : ''}</p>
        <button type="submit" disabled={loading}>
          Submit
        </button>
        {loading && <p>loading...</p>}
        {requestError && <p style={{ color: 'red' }}>{requestError}</p>}
      </form>
      <UserCard />
    </div>
  );
}
