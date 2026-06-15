'use client'

/* eslint-disable @next/next/no-img-element */

/** 1:1 port of the <dialog id="admissionopen"> from header.blade.php */

export function AdmissionDialog() {
  const close = () => {
    const d = document.getElementById('admissionopen') as HTMLDialogElement | null
    d?.close()
  }

  return (
    <dialog id="admissionopen">
      <h2 className="mfontsize" style={{ textAlign: 'center' }}>
        <span style={{ color: '#0031C4', textTransform: 'uppercase' }}>Apply Online</span>
      </h2>
      <div>
        <form
          id="applyonlineformsubmit"
          encType="multipart/form-data"
          className="onlineformsubmit wpcf7-form init"
          onSubmit={(e) => {
            e.preventDefault()
            ;(e.target as HTMLFormElement).reset()
            close()
            alert('Your Admission Request has been Received Successfully.')
          }}
        >
          <input type="hidden" name="type" value="applyonline" />
          <div>
            <div className="row" style={{ padding: 0, marginRight: 0, marginLeft: 0 }}>
              <div className="col-sm-12 col-md-6 col-lg-6">
                <p className="text-apply-name">
                  Name<sup className="required-asterisk">∗</sup><br />
                  <span className="wpcf7-form-control-wrap" data-name="firstname">
                    <input type="text" name="f_name" required defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Name" />
                  </span>
                </p>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6">
                <p className="text-apply-name">
                  Contact No.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                  <span className="wpcf7-form-control-wrap">
                    <input type="text" name="contactno" required defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Contact No" maxLength={10} />
                  </span>
                </p>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6">
                <p className="text-apply-name">
                  Alternative Contact No.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                  <span className="wpcf7-form-control-wrap">
                    <input type="text" name="altcontact" required defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Alternative Contact No" maxLength={10} />
                  </span>
                </p>
              </div>
              <div className="col-sm-12 col-md-12 col-lg-12">
                <p className="text-apply-name">
                  Address.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                  <span className="wpcf7-form-control-wrap">
                    <input type="text" name="address" required defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Address" />
                  </span>
                </p>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6">
                <p className="text-apply-name">
                  Email-Id.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                  <span className="wpcf7-form-control-wrap">
                    <input type="email" name="email" defaultValue="" size={40} required className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Email-" />
                  </span>
                </p>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6">
                <p className="text-apply-name">
                  Nationality.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                  <span className="wpcf7-form-control-wrap">
                    <input type="text" name="nationality" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Nationality" required />
                  </span>
                </p>
              </div>
              <div className="col-sm-12 col-md-12 col-lg-12">
                <div style={{ float: 'right' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-cancel"
                    style={{ border: 'unset', color: 'white', backgroundColor: 'red' }}
                    onClick={close}
                  >
                    Close
                  </button>
                  &nbsp;
                  <button
                    type="submit"
                    className="btn btn-sm btn-submit"
                    style={{ border: 'unset', color: 'white', backgroundColor: '#0031C4' }}
                  >
                    <span> Submit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
      <button onClick={close} aria-label="close" className="x">❌</button>
    </dialog>
  )
}
