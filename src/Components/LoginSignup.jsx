import React from 'react'
import hero from '../assets/hero.png'

function LoginSignup() {
  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-100'>
      <div className='w-[400px] rounded-lg shadow-lg p-8  bg-red-100'>
        
        {/* heading */}
        <h2 className='text-2xl font-bold text-center mb-6'>Login Form</h2>

        {/* form inputs */}

        {/* username */}
        <div className='bg-white rounded-lg shadow-md p-3 flex items-center mb-4'>
          <input type='text' placeholder='Name' className='outline-none w-full'></input>
        </div>

        {/*Email*/}
        <div className='bg-white rounded-lg shadow-md p-3 flex items-center mb-4'>
          <input type='email' placeholder='Email' className='outline-none mt-4 w-full'></input>
        </div>

        {/* password */}
        <div className='bg-white rounded-lg shadow-md p-3 flex items-center mb-4'>
          <input type='password' placeholder='Password' className='outline-none mt-4 w-full'></input>
        </div>


        <div className='text-sm mb-4'>
          Lost Password?
          <span className='text-blue-500 cursor-pointer'>Click Here</span>
        </div>
        

        {/* button */}
        <div className='flex gap-2'>
          <button className='bg-blue-500 px-5 py-2 w-full text-white rounded-md'>Submit</button>

        <button className='bg-blue-500 px-5 py-2 w-full text-white rounded-md'>Login</button>
        </div>

      </div>

    </div>
  )
}

export default LoginSignup