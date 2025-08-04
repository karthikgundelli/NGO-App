import React from 'react';
import './style.css';

const Form = () => {
  return (
    <div className="form-container">
      <form className="volunteer-form">
        <h1>Register as Volunteer</h1>

        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="phone">Phone:</label>
        <input type="tel" id="phone" name="phone" required />

        <label htmlFor="address">Address:</label>
        <input type="text" id="address" name="address" required />

        <label htmlFor="city">City:</label>
        <input type="text" id="city" name="city" required />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;
