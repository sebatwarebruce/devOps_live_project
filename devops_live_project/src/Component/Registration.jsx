import React from 'react';
import { useState } from 'react';
import './Registration.css';

function Registration(){
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const handlingchange =(e)=>{
    setFormData({
        ...formData,
        [e.target.name]: e.target.value});
    };
    const handleSubmit =(e)=>{
        e.preventDefault();
        console.log('Form Data Submitted:', formData);
    };
    return(
        <div className="registration-container">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username:</label>  
                    <input type="text" name="username" value={formData.username} onChange={handlingchange} />
                </div>
                <div className="form-group">
                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handlingchange} />
                </div>
                <div className="form-group">
                    <label>Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handlingchange} />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Registration;
    