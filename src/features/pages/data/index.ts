/**
 * CMS page content — sourced VERBATIM from the production Laravel database
 * (table: `pages`). The slug is `name` with spaces → hyphens, matching the
 * Laravel route helper `str_replace(' ', '-', $page->name)`.
 *
 * TODO: Replace with → apiClient.get<PageDetail>(`/api/pages/${slug}`)
 */

export interface PageDetail {
  /** URL slug — matches Laravel `str_replace(' ', '-', name)`. Note these are
   *  UPPERCASE (e.g. ABOUT-EPC) because the production DB stores names as
   *  uppercase strings and Laravel preserves case. */
  slug: string
  /** Page title as stored in DB. */
  name: string
  /** Raw HTML from `pages.description`. Rendered via dangerouslySetInnerHTML
   *  inside <div class="ck-content"> — styled by indexpage-inline.css. */
  description: string
  /** Originally `/storage/app/public/{pages.picture}`. The production picture
   *  paths point to files at `uploads/pages/{id}/header-image/{timestamp}.webp`
   *  which are NOT in the local codebase, so we fall back to inner banners. */
  picture: string
  seo_title: string
  seo_description: string
  seo_metakeyword: string
}

/** Maps a slug to its proper DB casing — handles case-insensitive URL lookups. */
const slugify = (name: string) => name.replace(/\s+/g, '-')

export const PAGES: PageDetail[] = [
  // ───── WHO WE ARE ─────────────────────────────────────────────────────────
  {
    slug: 'ABOUT-EPC',
    name: 'ABOUT EPC',
    picture: '/images/innerbanner1.jpg',
    seo_title: 'ABOUT EPC - Edu Plan Consultants',
    seo_description:
      'Explore how EPC - Edu Plan Consultants guides your study abroad journey with expert counseling, university selection, visa assistance, and personalized support',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<p><strong>Edu Plan Constulants (EPC) </strong>started their journey of offering education guidance and consultance in 2009 &amp; since then it has seen a remarkable achievement by providing education consultance to as many as 5000+ candidates from the state of J&amp;K.</p><p>Apart from providing consultance to the students, we have been assisting student with the scholarship across the globe and pver the years we have helped over 1500 student to get different kinds of scholarships and grants for their studies and research.</p><p>We at EPC, have over the 40+ years of collective experience in different fields. Other than providing consultance we also help with the patent, trademarks, copyright and many other intellectual property fillings. We are the only consultancy in Jammu and Kashmir and one of the very few in India. Also, EPC have partnered with J&amp;K Bank for education loan facility and we can offer you a direct hastle free loan onspot, for your educational purpose. The term and EMIs have been customized in such a way, that student will be only start paying his loan EMIs a year after the completion of his study (current degree). Thus making the student and parents stressfree and take away the burden of big amounts from the shoulders of your family.</p><p>Edu Plan Consultants (EPC) is a renowned name in educational consultancy services. For over a decade, EPC has played a significant role in national and international education by offering comprehensive counselling services to students and having placed students into quality institutions in Australia, Canada, New Zealand, Italy, Germany, The United Kingdom, The United States of America, Bangladesh, Iran, Kyrgyzstan, Kazakhstan, Georgia, Ukraine, and more recently, Hungary.</p><p>Currently, EPC in India has 3 offices spanning 3 cities in India and guide students and their families through the entire study domestic and overseas process - university/course selection, submission of application, assistance with the visa process (if required) and pre-departure planning. EPC is recognised by the Ministry of Micro, Small and Medium Enterprises.</p><h4><strong>Our Vision</strong></h4><p>To become an example of excellence by offering educational guidance, which will open up employment opportunities for the students of the country, we also want to become trend setters in professional educational guidance / consultation and bring the education in country at par with the best colleges and universities over the world.</p><h4><strong>Our Mission</strong></h4><p>To help student and to explain the benefits of offered courses and to provide assistance in selecting the correct discipline according to the aptitude and aspiration of the student, to provide healing touch counseling to all students from expert professional counselors for emotional, social and academic well being of the students.</p>`,
  },
  {
    slug: 'DIRECTORS-MESSAGE',
    name: 'DIRECTORS MESSAGE',
    picture: '/images/innerbanner2.jpg',
    seo_title: 'DIRECTORS MESSAGE - Edu Plan Consultants',
    seo_description:
      'Edu Plan Consultants Director shares our student-first philosophy & commitment to your global education success. Get expert guidance for your study abroad joury',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Faheem Abbas Bhat | Consultant for MBBS in Bangladesh',
    description: `<p><strong>Dear Students,</strong></p><p>As the Director of <strong>Edu Plan Consultants</strong>, I extend a warm welcome to each and every one of you. It is with great pleasure and enthusias.</p><p>Education is a transformative journey that opens doors to endless possibilities and empowers individuals to achieve their dreams. At <strong>Edu Plan Consultants</strong>, we are dedicated to guiding and supporting students like you in making informed decisions about your educational pursuits.</p><p>Choosing the right educational path is a significant decision that will shape your future. Our team of experienced Education Consultants is here to provide you with expert guidance, personalized advice, and valuable insights into various educational opportunities. We understand that each student is unique, with different aspirations, talents, and ambitions. Our goal is to help you explore your options, discover your strengths, and find the educational pathway that aligns with your goals and passions.</p><p>Education is not just about acquiring knowledge; it is about personal growth, skills development, and holistic learning. We encourage you to embrace every opportunity to expand your horizons, engage in extracurricular activities, and pursue your interests outside the classroom. Your educational journey should be a well-rounded experience that nurtures your intellect, creativity, and character.</p><p>As you navigate through the complexities of the educational landscape, remember that your success is not solely determined by academic achievements. While grades and qualifications are important, they do not define your potential. Cultivate qualities such as perseverance, resilience, and adaptability. These attributes will empower you to overcome challenges, seize opportunities, and thrive in an ever-changing world.</p><p>At <strong>Edu Plan Consultants</strong>, we uphold the highest standards of integrity and professionalism. We prioritize your best interests and strive to provide unbiased advice and accurate information. We are committed to ensuring that you make well-informed decisions and find educational institutions that align with your aspirations and meet your needs.&nbsp;<br>I encourage you to actively participate in the Consultancy process. Be open and honest about your goals, preferences, and concerns. Share your experiences, challenges, and aspirations with our team, as this will enable us to provide you with the best possible guidance and support.</p><p>Remember that your education is an investment in yourself and your future. It is a journey of self-discovery, personal growth, and lifelong learning. Embrace the opportunities that come your way, take ownership of your educational choices, and never stop seeking knowledge.</p><p>As the Director, I am here to ensure that you receive the highest quality of service and support. My team and I are dedicated to your success and are available to address any questions or concerns you may have. We are committed to providing a positive and enriching consultancy experience for each and every student.</p><p>I am excited to embark on this educational journey with you and witness your growth and achievements. Together, let us make your dreams a reality and shape a brighter future.</p><p>&nbsp;</p><p>Warm regards,</p><p><strong>Jaffar Saleem - </strong>Director</p><p><strong>Edu Plan Consultants</strong></p>`,
  },
  {
    slug: 'CSR',
    name: 'CSR',
    picture: '/images/innerbanner3.jpg',
    seo_title: 'Corporate Social Responsibility | Edu Plan Consultants',
    seo_description:
      'Boost your profile with CSR projects! Edu Plan Consultants provides specialized mentoring for students in Corporate Social Responsibility. Get an edge!',
    seo_metakeyword:
      'Education Initiatives, Supporting Students, Educational Access, Scholarship Programs, Student Development, Future Workforce, \r\nMentorship Programs, Educational Equity, \r\nEmpowering Youth, \r\nBridging the Education Gap, \r\nSkill Development Programs,',
    description: `<p>asdsa</p>`,
  },

  // ───── SERVICES ───────────────────────────────────────────────────────────
  {
    slug: 'CAREER-COUNSELLING',
    name: 'CAREER COUNSELLING',
    picture: '/images/innerbanner4.jpg',
    seo_title: 'CAREER COUNSELLING - Edu Plan Consultants',
    seo_description:
      'Struggling to choose a career? Edu Plan Consultants offers expert career counselling for students & professionals. Discover your path & plan for success.',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<p style="text-align:justify;">Zeroing down on a career path is the most important decision in an individual's life. Each one of us has gone through this difficult phase. However, at Edu Plan Consultants , we guide you and assist you in a selecting an appropriate career for yourself.</p><p style="text-align:justify;">Taking up a higher education program abroad is a big decision monetarily and emotionally for parents as well for the students. Whether you are a fresh 10 + 2 pass out, a fresh graduate with/out work experience, or a post graduate, Edu Plan Consultants has successful options for all. Expert advisers at Edu Plan Consultants<strong> </strong>help students in working on their career options after analysis of academics, aptitude/ interest of the students, available finances, chances of scholarships, specific location requirements, etc.</p><p style="text-align:justify;">At Edu Plan Consultants we make sure that all possible efforts are taken to guide students in selecting their study programs. Tens of thousands of students have benefited each year.</p><h5 style="text-align:justify;"><strong>Services offered</strong></h5><p style="text-align:justify;">Some of the services we provide during career counseling may include:</p><h5 style="text-align:justify;"><strong>Understanding Student's &nbsp;requirements</strong></h5><p style="text-align:justify;">At Edu Plan Consultants we comprehend and investigate the career requirement of the students. We provide professional support and assist students in organizing their opinions and ideas about career options and professional objectives.</p><h5 style="text-align:justify;"><strong>Selecting the University</strong></h5><p style="text-align:justify;">Students looking for postgraduate and doctorate level studies from abroad should select the universities having worldwide recognition and that are offering excellent education. At Edu Plan Consultants we help students to take their final call on the selection of the right university.</p><h5 style="text-align:justify;"><br><strong>Admission Processing</strong></h5><p style="text-align:justify;">At Edu Plan Consultants we assist students in filling up the admission form, getting financials ready and all the documentation and in applying for visa. The counselors at Edu Plan Consultants help students at every step to make them realize their dream of studying abroad successful.<br>&nbsp;</p><h5 style="text-align:justify;"><strong>Visa Processing</strong></h5><p style="text-align:justify;">Visa Processing and visa interview holds the key to a student's successful departure to a foreign university. The visa team at Edu Plan Consultants is always updated with the latest requirement, immigration policies and visa checklists. At Edu Plan Consultants we have a database of possible visa interview questions depending upon student's profile.<br>&nbsp;</p><h5 style="text-align:justify;"><strong>Guidance on Managing Finances</strong></h5><p style="text-align:justify;">At Edu Plan Consultants we also provide assistance to the students on arranging the finances. We make students understand the entire breakup of the expenditure involved and suggest them various options available in making them realize their dream of education abroad.</p><h5 style="text-align:justify;"><strong>SOP Preparation</strong></h5><p style="text-align:justify;">Aiming to know the real reason behind your decision to for education abroad and understanding scope of your study area nationally and internationally and to know your academic background SOP (Statement of Purpose) is required from a student's end. At Edu Plan Consultants we help students in preparing genuine and honest still appealing SOP.<br><br><br><br>&nbsp;</p>`,
  },
  {
    slug: 'UNIVERSITY-SELECTION',
    name: 'UNIVERSITY SELECTION',
    picture: '/images/innerbanner5.jpg',
    seo_title: 'UNIVERSITY SELECTION - Edu Plan Consultants',
    seo_description:
      'Struggling to choose the right university? Edu Plan Consultants guides you to your perfect fit. Get expert advice on courses, admissions & scholarships.',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<h3><strong>SELECTING THE RIGHT UNIVERSITY</strong></h3><p>Selecting a university abroad for education needs requires adequate guidance and expert advice to zero down on a particular country, institute, and study program. Edu Plan Consultants Ltd offer one-stop solutions to all queries towards university selection. At Edu Plan Consultants we help students get admissions into universities and colleges that best suit their personal, academic, financial and other parameters. The knowledge and rich experience of our counselors allows students to arrive at the best possible decisions.</p><p>With increasing number of universities and colleges offering numerous courses selecting a right course and a perfect institute is a big challenge. It is up to students to decide what is his/her priorities. A student need to have clear cut answers to following queries:</p><p>If the student wants the best course of his/her choice or the course that is good but offers enough options that he/she really wants.<br>If the student wants the perfect job placement.<br>If the student is ready to adapt to the university and course requirements as he/she will be staying there for three or more years</p><p>Process for selecting ideal university and course<br>Research: The more research the student puts into the selection process the better are the chances for getting the right course and right university.</p><p>Guidance: Once the entire research work is done at Edu Plan Consultants we help students to get acquainted to all the positive and negative aspects of going to any particular university and course.</p><p>Course specific institute: For certain specific courses the opportunity for course and university selection is quite limited. In that case as the choice is limited so Edu Plan Consultants is best to guide you for the institute selection.<br>&nbsp;</p>`,
  },
  {
    slug: 'ADMISSION-GUIDANCE',
    name: 'ADMISSION GUIDANCE',
    picture: '/images/innerbanner12.jpg',
    seo_title: 'ADMISSION GUIDANCE - Edu Plan Consultants',
    seo_description:
      'Struggling to choose the right university or course? Edu Plan Consultants offers expert admission guidance for studying abroad.',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<p>Edu Plan Consultants is committed to providing students with all the support required to gain an admissions in their desired institute.</p><p>We as counsellors assist student in finalizing their choice of University / College, apply to a course they desire pursue, and acquire an offer letter from the top Universities across the world. Education abroad is not just about surfing the internet, filing the application forms and sending students to the universities of their choice. The admission to a foreign university is a multifarious process that leads to a lot of queries, issues, and formalities that need to be looked into, understood, completed and followed through. Even a smallest mistakes or an error in the application process can lead to rejection.</p><p>Taking admission in a university abroad is a tough call. One needs adequate guidance, knowledge and information about the university admission processes unique to that university and the country. At Edu Plan Consultants we make every possible effort to make student's admission process in an international university simple and smooth. We thoroughly work on students' applications, elaborating on strengths and explanation of weaknesses. We also guide the student towards preparing a top quality Statement of Purpose (SoP).</p><p>At Edu Plan Consultants we assess the student's English skills and send our suggestions/recommendations to select Universities for admission. We follow up with the selected Universities to help a speedy and positive response.</p><p>Here at Edu Plan Consultants we offer personalized attention to the student's applications, ensuring that the submission of an error free and well presented application. The Letter of Recommendation (LOR) and Statement of Purpose (SOP) have great significance in the application process. The experts</p><p>Adequate presentation and documentation of the error-free application usually acts as the deciding factor for student getting the Offer Letter or not. At Edu Plan Consultants we follow the following procedure for admission:</p><ul><li style="list-style-type:disc;">Provide the students with the Application Form</li><li style="list-style-type:disc;">Make students understand the procedure of filling up the form</li><li style="list-style-type:disc;">Provide the details of the documents required</li><li style="list-style-type:disc;">Preparing the written documents: SOP (Statement of Purpose), RECO (Recommendation Letter), Resumes</li><li style="list-style-type:disc;">Prepare all the sealed and rightly addressed Envelope packets</li><li style="list-style-type:disc;">Sending the application online or via post</li><li style="list-style-type:disc;">Tracking delivery of your application to University/college</li></ul>`,
  },
  {
    slug: 'FINANCE-ASSISTANCE',
    name: 'FINANCE ASSISTANCE',
    picture: '/images/innerbanner13.jpg',
    seo_title: 'FINANCE ASSISTANCE - Edu Plan Consultants',
    seo_description:
      'Struggling with education costs? Edu Plan Consultants offers expert finance assistance for studying abroad. Explore scholarships, loans & financial aid options',
    seo_metakeyword:
      'Edu Plan Consultants - Education Loan for MBBS Abroad Consultants | Best Education Consultant in Srinagar | Education Loan for MBBS in Bangladesh',
    description: `<p>&nbsp;</p><p>Money plays the most significant role in releasing your dreams for education. Edu Plan Consultants offers guidance to students for education loans. At Edu Plan Consultants we have knowledge about all the national banks providing loans at affordable rates and with various approved financial institutions and private banks offering loans. This is a part of our regular service to all our registered student clients.</p><p>Studying abroad is a costly affair. Taking admission in an advanced degree program in a foreign university requires huge amount of money. Students and their parents need to bear the expenses of College fees along with various other expenses like food, accommodation, travel, stationeries etc. The foreign Universities mainly offer meritorious grants or scholarships to students on tuition fees. However, majority of the times students are encouraged to support their education due to very limited availability of grants and scholarship programs.</p><p>At Edu Plan Consultants we help students in our own way to secure financial aid by helping them apply for private loans, approach funding organizations, and work with them on their budgets and complete college fee transactions.</p><p>Students need to plan their finances in advance. The best thing would be to consult your parents and other family sponsors. Try checking how much money they can commit each year to your education. In another case the students can also take study loans from banks.</p><p>Edu Plan Consultants readily assist the students in planning their finances and taking loan from banks and also assist students in making a plan for the financial arrangements.</p>`,
  },
  {
    slug: 'SCHOLARSHIPS-GUIDANCE',
    name: 'SCHOLARSHIPS GUIDANCE',
    picture: '/images/innerbanner14.jpg',
    seo_title: 'SCHOLARSHIPS GUIDANCE - Edu Plan Consultants',
    seo_description:
      'Explore & secure the right scholarships with Edu Plan Consultants. Get expert guidance on applications, deadlines, and funding for your academic future.',
    seo_metakeyword:
      'Edu Plan Consultants - SCHOLARSHIPS for MBBS Abroad Consultants | Best Education Consultant in Srinagar | SCHOLARSHIPS for MBBS in Bangladesh',
    description: `<p>We understand the value of money spent and try our best to get students some form of financial aid in the form of tuition fee bursaries, scholarships, application fee waivers, etc. All awards are at the discretion of the Scholarship Committee of the University. Candidate with excellent academics, good performance on standardized exams and extra-curricular activities are eligible for scholarship awards. But this information needs to be presented in manner that it gets highlighted and noticed. At Edu Plan Consultants we make every possible effort to help deserving candidates get scholarships and financial assistance. In addition we highlight those programs that have internship options (paid or unpaid), industrial placements, etc to help students get a foothold into the work place much before they set out to look for jobs during their post study work permit periods.</p><p>Scholarships and financial aid fee waivers awarded to international students are absolutely at the discretion of the Scholarship Committee of the institutions. So a student aspiring to move to foreign land for higher education Edu Plan Consultants is your ultimate destination to get the best advice about how to succeed in winning scholarships.<br>&nbsp;</p>`,
  },
  {
    // Page id=9 — DB name is "TRAVEL ASSISTANCE" (slug TRAVEL-ASSISTANCE),
    // although the header menu LABEL is hardcoded as "TRAVELING ASSISTANCE".
    slug: 'TRAVEL-ASSISTANCE',
    name: 'TRAVEL ASSISTANCE',
    picture: '/images/innerbanner15.jpg',
    seo_title: 'TRAVEL ASSISTANCE - Edu Plan Consultants',
    seo_description:
      'Stranded abroad? Edu Plan Consultants offers 24/7 emergency travel assistance for students. Get help with medical issues,lost documents, and urgent travel need',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<p>Going away from home even for a day or so is always tough and imagine how it would feel when you have to travel abroad and that too all alone for years. At Edu Plan Consultants we understand the student's and their parent's anxiety and make student's journey quite comfortable and safe. When we talk about travelling assistance we are not just talking about flight tickets from native land to the foreign land or desired country but also travel from the airport to place where the students will be staying or if the stay is in hostel of the university campus.</p><p>At Edu Plan Consultants we take every possible effort to make a student's journey from their native country to the foreign country of their choice as seamless as possible. We guide them with travel tips and also assist with any airline bookings. This valuable service is provided free of cost.</p><p>Edu Plan Consultants takes the responsibility to book flights well in advance to help students get ideal departure dates, routes and that too at an affordable discounted rate. We also assist students in identifying the best airlines for heavy baggage schemes. There are a number of international airlines that offer special discounts for students of which Edu Plan Consultants is aware of and thus we suggest the names of these airlines to the students.</p>`,
  },
  {
    // Page id=10 — DB name is "PRE DEPATURE GUIDANCE" (typo "DEPATURE" is in
    // the production database — preserved exactly).
    slug: 'PRE-DEPATURE-GUIDANCE',
    name: 'PRE DEPATURE GUIDANCE',
    picture: '/images/innerbanner10.jpg',
    seo_title: 'PRE DEPATURE GUIDANCE - Edu Plan Consultants',
    seo_description:
      'Ensure a smooth study abroad journey with Edu Plan Consultants.Pre-departure guide: visa tips, accommodation,flights, finances & essential checklists. Get ready',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<p>Every student goes through feelings of leaving the comfort of home before taking his flight abroad for education. Therefore, at Edu Plan Consultants Limited the counselors are sensitive towards this situation and provide all the assistance and appropriate set of information that will help students in their airport pickups, accommodation arrangements, handling queries at the port of entry, migration, travel and in their settlement abroad.</p><p>At Edu Plan Consultants we organize pre departure training sessions for the students. It has been observed that majority of students traveling abroad face hassles while airports, transit, landing, luggage etc. We at Edu Plan Consultants explain each and every aspect of pre-departure to the student.</p><p>Students are allotted a 24x7 accessible number while traveling. It helps students to call Edu Plan Consultants for any clarification or take any information required while traveling.</p><p>At Edu Plan Consultants we also provide a checklist of pre-departure guidelines depending upon the country, city, or campus selected by student.</p>`,
  },
  // ───── FAQ ────────────────────────────────────────────────────────────────
  {
    // Page id=12 — DB name is "FAQs" (with lowercase 's').
    slug: 'FAQs',
    name: 'FAQs',
    picture: '/images/innerbanner16.jpg',
    seo_title: 'FAQs - Edu Plan Consultants',
    seo_description:
      'Frequently Asked Questions about studying abroad, MBBS abroad, visa, fees, and more — answered by Edu Plan Consultants.',
    seo_metakeyword:
      'FAQ, Edu Plan Consultants, MBBS Abroad FAQ, Study Abroad Questions, Visa FAQ',
    description: `<p style="text-align:center;"><strong>Edu Plan Consultants - EPC</strong> has been assisting students in studying in top study-abroad destinations since 2012. You can contact us if you need expert guidance on any step of studying abroad. From university applications to visa guidance, we offer help on every step of your journey. Don't hesitate to <a href="https://eduplanconsultants.com/reach-us"><strong>contact us!</strong></a></p>`,
  },

  // ───── VISA ASSISTANCE ────────────────────────────────────────────────────
  {
    slug: 'VISA-ASSISTANCE',
    name: 'VISA ASSISTANCE',
    picture: '/images/innerbanner11.jpg',
    seo_title: 'VISA ASSISTANCE - Edu Plan Consultants',
    seo_description:
      'Need help with your student visa? Edu Plan Consultants offers expert visa assistance for a smooth application process. Get guidance on documents, interviews',
    seo_metakeyword:
      'Edu Plan Consultants - MBBS Abroad Consultants | Best Education Consultant in Srinagar | Consultant for MBBS in Bangladesh',
    description: `<p>Getting a successful student visa is not an easy task. At Edu Plan Consultants we give free visa guidance to all the candidates. We guide our clients in the entire visa process from filling up applications, preparing financial statements to training candidates for mock interviews. Edu Plan Consultants staff remains regularly updated on the latest visa documentation rules and this helps us in guiding candidates towards filing their documents in the most presentable manner.</p><p>The competent staff at Edu Plan Consultants assists students with the visa applications, offer guidelines for financial statements and help students in preparing the file to meet the requirements of High Commission to ensure 100 per cent Visa success.</p><p>Every country has a different process and procedure for visa filing. We at Edu Plan Consultants assist students with the adequate information based on country to country. The glaring mistake that majority of the students make filing their papers is of applying with the same old documents of rejected visas. At Edu Plan Consultants we guide students with the clarity and all the check list information is available at our offices. Based on the checklist for all the countries, the guidelines are given on financial documents and the visa filing process.</p><p>Here we present the checklist:</p><p><strong>Student Application form</strong></p><p><strong>Bank draft for the applicable visa processing fees</strong></p><p><strong>Offer letter from university/college</strong></p><p><strong>Visa Application form</strong></p><p><strong>TOEFL/ IELTS score sheet</strong></p><p><strong>Copy of academic and work experience documents</strong></p><p><strong>Valid passport</strong></p><p><strong>Medical reports</strong></p><p><strong>Passport size color photograph</strong></p><p><strong>A copy of the in-principle approval letter Bank Loan</strong></p><p><strong>Copy of Academic documents</strong></p><p><strong>Bank statements, Pay slips etc</strong></p><p><strong>Travel document</strong></p><p><strong>The letter of acceptance from the University</strong></p><p><strong>Evidence of sponsorship.</strong></p><p><strong>Present form I-20 A-B (also an electronic version of the same through SEVIS) that authenticates acceptance of the student at the DHS approved college</strong></p><p><strong>Proof of SEVIS I-901 fee payment</strong></p><p><strong>Sufficient knowledge of English</strong></p><p><strong>Financial capacity</strong></p><p><strong>Proficiency in English</strong></p><p><strong>Be of good character</strong></p><p><strong>Overseas Student Health Cover</strong></p>`,
  },
]

/** Case-insensitive lookup (DB MySQL VARCHAR is case-insensitive by default,
 *  so /page/about-epc and /page/ABOUT-EPC both resolve in Laravel). */
export function getPageBySlug(slug: string): PageDetail | undefined {
  const upper = slug.toUpperCase()
  return PAGES.find((p) => p.slug.toUpperCase() === upper)
}

/** Re-export for use by Header / Footer / QuickSideNav. */
export { slugify }
