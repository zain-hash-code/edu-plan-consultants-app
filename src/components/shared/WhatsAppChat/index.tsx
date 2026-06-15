'use client'

import { useState } from 'react'
import { useSettings } from '@/features/settings/hooks'

/* eslint-disable @next/next/no-img-element */

/**
 * 1:1 port of the WhatsApp chat widget from footer.blade.php.
 * Counselor list + "How can I help you?" launcher pinned bottom-right.
 */

interface Counselor {
  name: string
  label: string
  image: string
  number: string
}

const COUNSELORS: Counselor[] = [
  { name: 'Farah Khan',  label: 'Senior Counselor', image: '/vendor/themes/edu/img/icons/farheen-epc.png', number: '+919596112113' },
  { name: 'Aiman Aslam', label: 'Senior Counselor', image: '/vendor/themes/edu/img/icons/kinza-epc.png',   number: '+919622276619' },
  { name: 'Amir Ali',    label: 'Counselor',        image: '/vendor/themes/edu/img/icons/ali-epc.png',     number: '+917298082243' },
]

export function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<Counselor | null>(null)
  const [message, setMessage] = useState('')
  const { data: settings } = useSettings()

  // Headline phone shown in the chat footer — driven by /settings.
  const PRIMARY_PHONE = settings?.contact.primary_phone ?? '+91-7006 779 532'

  const send = () => {
    if (!message.trim() || !active) return
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    const base = isMobile ? 'whatsapp://send' : 'https://web.whatsapp.com/send'
    const url = `${base}?phone=${active.number}&text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    setMessage('')
    setActive(null)
    setOpen(false)
  }

  const close = () => {
    setActive(null)
    setOpen(false)
    setMessage('')
  }

  return (
    <>
      <style>{`
        #whatsapp-chat{position:fixed;background:#fff;width:350px;border-radius:10px;box-shadow:0 1px 15px rgba(32,33,36,.28);bottom:90px;right:30px;overflow:hidden;z-index:99;transform:scale(1);}
        a.blantershow-chat{background:linear-gradient(to left top,#23ab23,#4ee74e);color:#fff;position:fixed;z-index:98;bottom:25px;right:30px;font-size:15px;padding:10px 20px;border-radius:30px;box-shadow:0 1px 15px rgba(32,33,36,.28);text-decoration:none;cursor:pointer;display:inline-flex;align-items:center;}
        a.blantershow-chat svg{transform:scale(1.2);margin:0 10px 0 0;}
        .header-chat{background:linear-gradient(to right top,#23ab23,#4ee74e);color:#fff;padding:20px;}
        .header-chat h3{margin:0 0 10px;}
        .header-chat p{font-size:14px;line-height:1.7;margin:0;}
        .info-avatar{position:relative;}
        .info-avatar img{border-radius:100%;width:50px;float:left;margin:0 10px 0 0;}
        a.informasi{padding:20px;display:block;overflow:hidden;cursor:pointer;text-decoration:none;color:inherit;}
        a.informasi:hover{background:#f1f1f1;}
        .info-chat span{display:block;}
        span.chat-label{font-size:12px;color:#888;}
        span.chat-nama{margin:5px 0 0;font-size:15px;font-weight:700;color:#222;}
        .blanter-msg{color:#444;padding:20px;font-size:12.5px;text-align:center;border-top:1px solid #ddd;}
        textarea#chat-input{border:none;font-family:Arial,sans-serif;width:100%;height:20px;outline:none;resize:none;}
        a#send-it{color:#555;width:40px;margin:-5px 0 0 5px;font-weight:700;padding:8px;background:#eee;border-radius:10px;cursor:pointer;text-decoration:none;display:inline-block;}
        .first-msg{background:#f5f5f5;padding:30px;text-align:center;}
        .first-msg span{background:#e2e2e2;color:#333;font-size:14.2px;line-height:1.7;border-radius:10px;padding:15px 20px;display:inline-block;}
        .start-chat .blanter-msg{display:flex;}
        a.close-chat{position:absolute;top:5px;right:15px;color:#fff;font-size:30px;cursor:pointer;text-decoration:none;line-height:1;}
        @media screen and (max-width:480px){#whatsapp-chat{width:auto;left:5%;right:5%;font-size:80%;}}
        .wa-icon{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#fff;color:#23ab23;font-weight:900;font-size:13px;}
      `}</style>

      {open && (
        <div id="whatsapp-chat">
          <div className="header-chat">
            {!active ? (
              <div className="head-home">
                <h3>Welcome!</h3>
                <p>
                  Select Counselor profiles below to initiate chat. They&apos;re here to assist you on your educational
                  journey. Let&apos;s get started!
                </p>
              </div>
            ) : (
              <div className="get-new">
                <div style={{ fontSize: 12 }}>{active.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{active.name}</div>
              </div>
            )}
            <a className="close-chat" onClick={close}>×</a>
          </div>

          {!active ? (
            <div className="home-chat">
              {COUNSELORS.map((c) => (
                <a key={c.number} className="informasi" onClick={() => setActive(c)} title={`Chat with ${c.name} on Whatsapp`}>
                  <div className="info-avatar">
                    <img src={c.image} alt={c.name} />
                  </div>
                  <div className="info-chat">
                    <span className="chat-label">{c.label}</span>
                    <span className="chat-nama">{c.name}</span>
                  </div>
                </a>
              ))}
              <div className="blanter-msg">
                Call us to <b>{PRIMARY_PHONE}</b> from <i>{settings?.contact.business_hours ?? '10 am to 6 pm'}</i>
              </div>
            </div>
          ) : (
            <div className="start-chat">
              <div className="first-msg">
                <span>
                  &ldquo;Welcome, future trailblazers! 🌟 <br />
                  Let&apos;s navigate the exciting terrain of career exploration together. Ask questions, seek advice,
                  and let the conversation be your compass as you chart your course toward a bright and fulfilling
                  future. The adventure begins here.
                </span>
              </div>
              <div className="blanter-msg">
                <textarea
                  id="chat-input"
                  placeholder="Write a response"
                  maxLength={200}
                  rows={1}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <a id="send-it" onClick={send}>Send</a>
              </div>
            </div>
          )}
        </div>
      )}

      <a className="blantershow-chat" onClick={() => setOpen(true)} title="Show Chat">
        {/* Inline white WhatsApp glyph — matches Font Awesome fa-whatsapp used in the original */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
          width="18"
          height="18"
          fill="#fff"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
        How can I help you?
      </a>
    </>
  )
}
