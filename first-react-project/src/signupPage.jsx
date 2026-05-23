import { Link, useOutletContext } from "react-router-dom";

function SignupPage() {
  const {
    formData,
    handleChange,
    handleSignupSubmit: handleSubmit,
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
        <h1>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <input
            type='text'
            name='name'
            placeholder='Name'
            value={formData.name}
            onChange={handleChange}
            autoComplete='name'
          />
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
            autoComplete='new-password'
          />
          <button type='submit'>Sign up</button>
        </form>
        <button
          type='button'
          className='google-button'
          onClick={handleGoogleSignIn}
        >
          Sign up with Google
        </button>
        <p>
          Want to go straight to the main page?{" "}
          <Link to='/loginPage'>Login Page</Link>
        </p>
        <p>
          Already have an account? <Link to='/login'>Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
