import React, { useState } from "react";

function Forum() {
    const [values, setValues] = useState({
        firstname: '',
        lastname: '',
        email: '',
        contact: '',
        gender : '',
        subject : '',
        resume : '',
        about : '',
    })
    const handleChanges = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };{values.resume && (
    <span className="text-sm mt-1">{values.resume.name}</span>
  )}
    const   handleSubmit = (e) => {
        e.preventDefault();
        console.log(values);
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Registration Form
        </h2>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600">
            First Name
          </label>
          <input
            type="text"
            name="firstname"
            placeholder="Enter First Name"
            className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>handleChanges(e)} required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600">Last Name</label>
          <input
            type="text"
            name="lastname"
            placeholder="Enter Last Name"
            className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>handleChanges(e)} required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>handleChanges(e)} required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600">Contact</label>
          <input
            type="tel"
            name="contact"
            placeholder="Enter Contact"
            className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 "
              onChange={(e)=>handleChanges(e)} required 
          
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Gender
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-1">
              <input type="radio" name="gender" className="accent-blue-500" onChange={(e)=>handleChanges(e)}   value="Male" required />
              Male
            </label>
            <label className="flex items-center gap-1">
              <input type="radio" name="gender" className="accent-blue-500" onChange={(e)=>handleChanges(e)} value="Female" required />
              Female
            </label>
            <label className="flex items-center gap-1">
              <input type="radio" name="gender" className="accent-blue-500" onChange={(e)=>handleChanges(e)} value="Other" required />
              Other
            </label>
          </div>
        </div>

       <div className="flex flex-col">
  <label className="text-sm font-medium text-gray-600">Subject</label>
  <select
    name="subject"
    className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
    defaultValue="" 
    required
      onChange={handleChanges}
  >
    <option value="" disabled hidden>
      Select Subject
    </option>
    <option value="Math">Math</option>
    <option value="Physics">Physics</option>
    <option value="English">English</option>
  </select>
</div>


        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Upload Resume
          </label>
          <label className="cursor-pointer flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition w-max text-sm">
            Choose File
            <input type="file" name="resume" className="hidden " onChange={(e)=>handleChanges(e)} required /> 
          </label>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600">About</label>
          <textarea
            name="about"
            rows="4"
            placeholder="Enter About"
            className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>handleChanges(e)} required
          ></textarea>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
          >
            Submit
          </button>
          <button
            type="reset"
            className="w-full bg-gray-400 text-white py-2 rounded-md hover:bg-gray-500 transition"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default Forum; 
