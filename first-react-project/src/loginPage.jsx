import { Link, useOutletContext } from "react-router-dom";

function LoginPage() {
  const {
    formData,
    handleChange,
    handleLoginSubmit: handleSubmit,
    handleGoogleSignIn,
  } = useOutletContext();

  return (
    <div className='page-container'>
      <div className='left-container'>
        <div>
          <h1>Dashboard</h1>
        </div>
        <p>
          Join Oliver Dean and thousands of others managing Super Cool Projects
        </p>
      </div>
      <div className='right-container'>
        <h1>Log in</h1>
        <form onSubmit={handleSubmit}>
          <input
            type='email'
            name='email'
            placeholder='Email'
            value={formData.email}
            onChange={handleChange}
            autoComplete='email'
          />
          <input
            type='password'
            name='password'
            placeholder='Password'
            value={formData.password}
            onChange={handleChange}
            autoComplete='current-password'
          />
          <button type='submit'>Log in</button>
        </form>
        <button
          type='button'
          className='google-button'
          onClick={handleGoogleSignIn}
        >
          Sign In with Google
        </button>
        <p>
          Want to go straight to the main page?{" "}
          {/* <Link to='/mainPage'>Main Page</Link> */}
        </p>
        <p>
          Need an account? <Link to='/signup'>Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
