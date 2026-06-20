'use client'
/* eslint-disable @next/next/no-img-element */
import { toast } from 'sonner'
import { Header } from '@/components/shared/Header'
import { HeroSlider } from '@/features/home/components/HeroSlider'
import { MbbsIndiaSection } from '@/features/home/components/MbbsIndiaSection'
import { ExamSlider } from '@/features/home/components/ExamSlider'
import { UniversitySection } from '@/features/home/components/UniversitySection'
import { GallerySection } from '@/features/home/components/GallerySection'
import { CoursesSection } from '@/features/home/components/CoursesSection'
import { FeedbackSection } from '@/features/home/components/FeedbackSection'
import { VisaScroll } from '@/features/home/components/VisaScroll'
import { InstituteMarquee } from '@/features/home/components/InstituteMarquee'
import { Footer } from '@/components/shared/Footer'
import { AdmissionDialog } from '@/components/shared/AdmissionDialog'
import { WhatsAppChat } from '@/components/shared/WhatsAppChat'
import { submitEnquiry } from '@/features/home/services'

const slug = (s: string) => s.replace(/\s+/g, '-').toLowerCase()

async function handleInlineForm(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const fd = new FormData(e.currentTarget)
  const form = e.currentTarget
  try {
    await submitEnquiry({
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('tnumber') ?? ''),
      course: String(fd.get('course') ?? ''),
      type: String(fd.get('type') ?? ''),
    })
    form.reset()
    toast.success('Enquiry submitted! We will contact you shortly.')
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
  }
}

export function HomePageClient() {
  const year = new Date().getFullYear()
  const nextYearShort = String(year + 1).slice(-2)

  return (
    <>
      <Header />

      <HeroSlider />

      {/* §1 Most Famous Institutes marquee */}
      <InstituteMarquee />

      {/* §2 MBBS in India — dynamic from API */}
      <MbbsIndiaSection />

      {/* §3 Scholarship & Examinations */}
      <ExamSlider />

      {/* §4 Courses */}
      <CoursesSection />

      <style>{`
        .responsive-margin{margin-top:0;margin-top:-140px;}
        @media (max-width:768px){.responsive-margin{margin-top:-10px;}}
      `}</style>

      <section className="universities">
        <div className="form_container_university">
          <div role="form" className="wpcf7" lang="ru-RU" dir="ltr">
            <form className="wpcf7-form init" onSubmit={handleInlineForm}>
              <div className="form__header2 form__header3 test">
                <br />
                <h3 className="admission-form__header form__header3 form-spacing">COMPLETE THE FORM</h3>
                <p className="admission-form__subtitle form__text3">
                  Fill in the online application form to apply right now!
                </p>
                <input type="hidden" name="type" value="enquiry2" />
                <span className="wpcf7-form-control-wrap" data-name="your-name">
                  <input type="text" name="name" defaultValue="" size={40} className="wpcf7-form-control" placeholder="Your name" />
                </span>
                <span className="wpcf7-form-control-wrap" data-name="your-mail">
                  <input type="email" name="email" defaultValue="" size={40} className="wpcf7-form-control" placeholder="Your Email" />
                </span>
                <span className="wpcf7-form-control-wrap" data-name="your-phone">
                  <input type="text" name="tnumber" defaultValue="" size={40} className="wpcf7-form-control" placeholder="Your phone" />
                </span>
                <span className="wpcf7-form-control-wrap" data-name="your-course">
                  <input type="text" name="course" defaultValue="" size={40} className="wpcf7-form-control" placeholder="Your Course" />
                </span>
                <input type="submit" value="Send" className="wpcf7-form-control has-spinner wpcf7-submit btn btn--submit admission-form__btn" />
              </div>
            </form>
          </div>
        </div>

        <div className="rectangle-decorate-block">
          <img className="rectangle-decorate-block__arr-transparent" src="/vendor/themes/edu/img/icons/arr-decorateTranspatent.svg" alt="Edu Plan Consultants" loading="lazy" />
          <img className="rectangle-decorate-block__arr-white" src="/vendor/themes/edu/img/icons/arr-decorateWhiteOpacity.svg" alt="Edu Plan Consultants" loading="lazy" />
          <div className="rectangle-decorate-block__red" />
          <div className="rectangle-decorate-block__transparent" />
        </div>
        <div className="square-decorate" />
        <div className="square-decorate square-decorate--transparent" />

        <div className="responsive-margin">
          <UniversitySection />
        </div>
      </section>

      {/* Admission section */}
      <section className="admission">
        <div className="diamond-decorate diamond-decorate--blue">
          <div className="diamond-decorate-transparent" />
        </div>
        <div className="container">
          <div className="admission-block-wrap">
            <div className="admission-item-wrap">
              <div className="title-block">
                <h3 className="title-block__header">ONLINE ADMISSION PROCESS</h3>
                <div className="line"><span className="line-circle" /></div>
                <p className="title-block__content">
                  We provide the best assistance to make the Admission Process as easy as possible. Follow simple steps and consult our managers along the way.
                </p>
                <div className="line"><span className="line-circle" /></div>
              </div>

              <div className="admission-item">
                <div className="steps-wrap">
                  <div className="step_block">
                    <img src="/vendor/themes/edu/img/icons/step-1.svg" loading="lazy" alt="step-1" className="step_header_img" />
                    <h4 className="step_header_h4">Choose the Course</h4>
                    <p className="step_content">Consult with us to define the perfect university just for you.</p>
                    <p className="step_number_content">step</p>
                    <p className="step_number">01</p>
                  </div>
                  <div className="step_block">
                    <img src="/vendor/themes/edu/img/icons/step-2.svg" loading="lazy" alt="step-2" className="step_header_img" />
                    <h4 className="step_header_h4">Apply Online</h4>
                    <p className="step_content">Start your application online to get the Invitation Letter.</p>
                    <p className="step_number_content">step</p>
                    <p className="step_number">02</p>
                  </div>
                  <div className="step_block">
                    <img src="/vendor/themes/edu/img/icons/step-3.svg" loading="lazy" alt="step-3" className="step_header_img" />
                    <h4 className="step_header_h4">Obtain a VISA</h4>
                    <p className="step_content">Let us take care of your documents and VISA process.</p>
                    <p className="step_number_content">step</p>
                    <p className="step_number">03</p>
                  </div>
                  <div className="step_block">
                    <img src="/vendor/themes/edu/img/icons/step-4.svg" loading="lazy" alt="step-4" className="step_header_img" />
                    <h4 className="step_header_h4">Arrive to Study</h4>
                    <p className="step_content">Meet our representative at the airport and start your classes!</p>
                    <p className="step_number_content">step</p>
                    <p className="step_number">04</p>
                  </div>
                </div>
              </div>

              <div role="form" className="wpcf7" lang="ru-RU" dir="ltr">
                <form className="wpcf7-form init" onSubmit={handleInlineForm}>
                  <div className="form__header2 form__header3 test">
                    <br />
                    <h3 className="admission-form__header form__header3 form-spacing">COMPLETE THE FORM</h3>
                    <p className="admission-form__subtitle form__text3">
                      Fill in the online application form to apply right now!
                    </p>
                    <input type="hidden" name="type" value="admission-process" />
                    <span className="wpcf7-form-control-wrap" data-name="your-name">
                      <input type="text" name="name" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Full name" />
                    </span>
                    <span className="wpcf7-form-control-wrap" data-name="your-country">
                      <input type="text" name="course" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Type Course" />
                    </span>
                    <span className="wpcf7-form-control-wrap" data-name="your-mail">
                      <input type="email" name="email" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text wpcf7-email admission-form__input" placeholder="Type Email" />
                    </span>
                    <span className="wpcf7-form-control-wrap" data-name="your-phone">
                      <input type="text" name="tnumber" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Type Phone Number" />
                    </span>
                    <input type="submit" value="Send" className="wpcf7-form-control has-spinner wpcf7-submit btn btn--submit admission-form__btn" />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <img src="/vendor/themes/edu/img/icons/arrow-decorate_admission.svg" alt="Edu Plan Consultants" loading="lazy" className="arrow-decorate" />
      </section>

      {/* Admission Banner */}
      <section className="academic-header" style={{ display: 'block', marginBottom: '2rem' }}>
        <div>
          <div className="academic-header__content">
            <img className="academic-header__icon" src="/vendor/themes/edu/img/icons/graduation-icon.svg" loading="lazy" alt="graduation" />
            <h2 className="academic-header__title">Admissions</h2>
            <div className="academic">
              <span className="academic__years">{year}-{nextYearShort}</span>
              <h5 className="academic__title">are open!</h5>
            </div>
            <div className="banner">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  const d = document.getElementById('admissionopen') as HTMLDialogElement | null
                  d?.showModal()
                }}
                style={{ marginLeft: 'auto' }}
              >
                apply now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <img src="/vendor/themes/edu/img/icons/arrow-decorate.svg" alt="Edu Plan Consultants" loading="lazy" className="arrow-decorate" />
        <img src="/vendor/themes/edu/img/icons/dots-decorate-blue.svg" alt="Edu Plan Consultants" loading="lazy" className="dots-decorate" />
        <div className="container">
          <div className="benefits_content">
            <div className="benefits_content_top">
              <div className="title-block">
                <h3 className="title-block__header">why choose Edu Plan Consultants</h3>
                <div className="line"><span className="line-circle" /></div>
                <p className="title-block__info">
                  Edu Plan Consultants has an outstanding reputation for its dedicated guidance and support of students in their dreams and ambition to study in India and Abroad. Edu Plan Consultants guide you through every step of the Admission Process, including getting an Invitation Letter and VISA.
                </p>
              </div>
              <div className="benefits_buttons">
                <a href={`/${slug('CAREER COUNSELLING')}`} className="btn benefits_left_btn btn--university-active">Counselling</a>
                <a href={`/${slug('ABOUT EPC')}`} className="btn benefits_right_btn">More Details →</a>
              </div>
            </div>
            <div className="benefits_content_bottom_container">
              <div className="benefits_content_bottom">
                <div className="benefits_number_left">
                  <p className="benefits_number">22 k+</p>
                  <p className="benefits_number_text">Students</p>
                </div>
                <div className="benefits_number_center">
                  <p className="benefits_number">870+</p>
                  <p className="benefits_number_text">Courses</p>
                </div>
                <div className="benefits_number_right">
                  <p className="benefits_number">28k+</p>
                  <p className="benefits_number_text">Partners</p>
                </div>
              </div>
            </div>
          </div>

          <div className="benefits_img">
            <img className="benefits_img_decorate" src="/vendor/themes/edu/img/icons/thinking_girl_benefits.png" loading="lazy" alt="Edu Plan Consultants-Admission" />
            <div className="benefits_admission_man">
              <div className="benefits_admission_man_img" />
              <div className="benefits_admission_man_text_container">
                <p className="benefits_admission_man_header">Admission manager</p>
                <p className="benefits_admission_man_content">How may I help you?</p>
              </div>
            </div>
          </div>

          <div className="benefits-items">
            <div className="benefits-item">
              <img src="/vendor/themes/edu/img/icons/benefits-icon-1.svg" alt="Edu Plan Consultants" loading="lazy" className="benefits-item__icon" />
              <h5 className="benefits-item__info">ENGLISH MEDIUM OF INSTRUCTION</h5>
            </div>
            <div className="benefits-item">
              <img src="/vendor/themes/edu/img/icons/benefits-icon-2.svg" alt="Edu Plan Consultants" loading="lazy" className="benefits-item__icon" />
              <h5 className="benefits-item__info">EASY ADMISSION PROCESS</h5>
            </div>
            <div className="benefits-item">
              <img src="/vendor/themes/edu/img/icons/benefits-icon-3.svg" alt="Edu Plan Consultants" loading="lazy" className="benefits-item__icon" />
              <h5 className="benefits-item__info">AFFORDABLE FEES</h5>
            </div>
            <div className="benefits-item">
              <img src="/vendor/themes/edu/img/icons/benefits-icon-4.svg" alt="Edu Plan Consultants" loading="lazy" className="benefits-item__icon" />
              <h5 className="benefits-item__info">EUROPEAN LEVEL OF EDUCATION</h5>
            </div>
          </div>
        </div>
      </section>

      <GallerySection />
      <FeedbackSection />
      <VisaScroll />

      <Footer />

      <AdmissionDialog />
      <WhatsAppChat />
    </>
  )
}
