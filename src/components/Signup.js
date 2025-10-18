import React, { useState } from 'react'

const Signup = (props) => {

    const [credentials, setCredentials] = useState({name: "", email: "", password: "", cpassword: ""});

    const handleSubmit = (e) => {
        e.preventDefault();
        props.showAlert("Signed Up Successfully!", "success")
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

  return (
    <div classNmae="container">
       <form onSubmit={handleSubmit}>
                <div className="mb-3">
                <h2 className="my-3">Create an Account</h2>
                    <label htmlFor="name" className="form-label my-3"><strong>Enter your Name</strong></label>
                    <input type="text" className="form-control" id="name" name="name" aria-describedby="nameHelp" value={credentials.name} onChange={onChange} required/>
                </div>

                <div className="mb-3">
                    <label htmlFor="email" className="form-label"><strong>Enter your Email Address</strong></label>
                    <input type="email" className="form-control" id="email" name="email" aria-describedby="emailHelp" value={credentials.email} onChange={onChange} required/>
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label"><strong>Enter your Password</strong></label>
                    <input type="password" className="form-control" id="password" name="password" value={credentials.password} onChange={onChange} required/>
                </div>

                <div className="mb-3">
                    <label htmlFor="cpassword" className="form-label"><strong>Confirm Password</strong></label>
                    <input type="password" className="form-control" id="cpassword" name="cpassword" value={credentials.cpassword} onChange={onChange} required/>
                </div>

                <button type="submit" className="btn btn-success">Sign Up</button>
            </form>
    </div>
  )
}

export default Signup
