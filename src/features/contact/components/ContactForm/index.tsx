'use client'

/* eslint-disable @next/next/no-img-element */

/** Port of the #contactform from contact.blade.php. */
export function ContactForm() {
  return (
    <form
      id="contactform"
      encType="multipart/form-data"
      onSubmit={(e) => {
        e.preventDefault()
        ;(e.target as HTMLFormElement).reset()
        alert('Your Email Received Successfully... Our Counselor will Contact You Soon')
      }}
    >
      <div className="row">
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="text" className="form-control" name="name" placeholder="Name" required style={{ width: '100%', border: '1px solid black' }} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="email" className="form-control" name="email" placeholder="Email" required style={{ width: '100%', border: '1px solid black' }} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="tel" className="form-control" name="phone_no" placeholder="Phone No" required style={{ width: '100%', border: '1px solid black' }} maxLength={10} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="text" className="form-control" name="subject" placeholder="Subject" required style={{ width: '100%', border: '1px solid black' }} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-12" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <textarea name="message" cols={30} rows={5} className="form-control" placeholder="Write Your Message" style={{ width: '100%' }} />
          </div>
          <button type="submit" className="contact-btn">
            <i className="fa fa-paper-plane" /> Send Message
          </button>
        </div>
      </div>
    </form>
  )
}
