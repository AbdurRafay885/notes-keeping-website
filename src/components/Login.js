import React, { useState } from 'react'

const Login = (props) => {

    const [credentials, setCredentials] = useState({email: "", password: ""});

    const handleSubmit = (e) => {
        e.preventDefault();
        props.showAlert("Loged In Successfully!", "success")
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="mt-2">
                    <h2 className="my-3">Log In to Continue</h2>
                    <label htmlFor="email" className="form-label my-3"><strong>Enter your Email Address</strong></label>
                    <input type="email" className="form-control" id="email" name="email" aria-describedby="emailHelp" value={credentials.email} onChange={onChange} required/>
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label"><strong>Enter your Password</strong></label>
                    <input type="password" className="form-control" id="password" name="password" value={credentials.password} onChange={onChange} required/>
                </div>

                <button type="submit" className="btn btn-success">Log In</button>
            </form>
        </div>
    )
}

export default Login
