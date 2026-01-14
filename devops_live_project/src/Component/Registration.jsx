import React from 'react';
import { useState } from 'react';
import './Registration.css';

function Registration(){
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        termsAccepted: false
    });

    const [errors, setErrors] = useState({});

    const handlingchange =(e)=>{
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.username) newErrors.username = 'Username is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (!formData.termsAccepted) newErrors.terms = 'You must accept the terms and conditions';
        return newErrors;
    };

    const handleSubmit =(e)=>{
        e.preventDefault();
        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setErrors({});
        console.log('Form Data Submitted:', formData);
        alert('Registration successful!');
    };
    return(
        <div className="registration-container">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username:</label>  
                    <input type="text" name="username" value={formData.username} onChange={handlingchange} placeholder="Enter your username" />
                    {errors.username && <span className="error">{errors.username}</span>}
                </div>
                <div className="form-group">
                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handlingchange} placeholder="Enter your email" />
                    {errors.email && <span className="error">{errors.email}</span>}
                </div>
                <div className="form-group">
                    <label>Phone Number:</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handlingchange} placeholder="Enter your phone number" />
                    {errors.phone && <span className="error">{errors.phone}</span>}
                </div>
                <div className="form-group">
                    <label>Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handlingchange} placeholder="Enter your password" />
                    {errors.password && <span className="error">{errors.password}</span>}
                </div>
                <div className="form-group">
                    <label>Confirm Password:</label>
                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handlingchange} placeholder="Confirm your password" />
                    {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
                </div>
                <div className="form-group checkbox">
                    <input type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handlingchange} id="terms" />
                    <label htmlFor="terms" className="checkbox-label">I agree to the terms and conditions</label>
                    {errors.terms && <span className="error">{errors.terms}</span>}
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Registration;
    