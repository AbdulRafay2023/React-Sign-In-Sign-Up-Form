import React from 'react'

const LoginSignup = () => {
  return (
    <div>
      <div className='w-28px h-40px flex justify-center items-center'>
        <h1>Login Form</h1>
      <div>
        <label htmlFor="username">Username:</label>
        <input type="text" id="username" name="username" />
      </div>
      </div>
    </div>
  )
}

export default LoginSignup
