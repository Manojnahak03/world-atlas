import React from 'react'
import '../App.css'

const Contact = () => {

  const handleFormSubmit = (FormData)=>{
    const formData = Object.fromEntries(FormData.entries())
    console.log(formData)
  };

  return (
    <section className='section-contact'>
      <h2 className='container-title'>Contact Us</h2>

      <div className='contact-wrapper container'>
      <form action={handleFormSubmit} >
        <input type="text" className='form-control' required autoComplete='false' placeholder='Enter Your Name :' name='username' />
        <input type="email"  className='form-control' placeholder='Enter your email' name='email' required autoComplete='false'/>
        <textarea name="message" className='form-control' rows="10" placeholder='Enter Your Message' required autoComplete='false' ></textarea>
        <button type='submit' value="send">Send</button>
      </form>
      </div>
    </section>
  )
}

export default Contact
