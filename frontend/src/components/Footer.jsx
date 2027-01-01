import { useState } from 'react';

const INFO = {
  'Privacy Policy': [
    'We collect your name, phone number and order details.',
    'We use them only to handle your order and bill. We do not sell your information.',
    'Orders are saved in our database. You can ask us to correct or delete them.',
  ],
  'Terms of Use': [
    'Please give a correct name and phone number.',
    'Prices are in Indian Rupees and may change.',
    'Some drinks contain milk, nuts or spices. Please ask before ordering.',
    'For cancellation or refund, please contact the shop.',
  ],
};

export default function Footer() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <footer className="footer noprint">
        <p>© {new Date().getFullYear()} Chai Tapari BZ. All Rights Reserved.</p>
        <p>
          <button className="link" onClick={() => setOpen('Privacy Policy')}>Privacy Policy</button>
          {' • '}
          <button className="link" onClick={() => setOpen('Terms of Use')}>Terms of Use</button>
        </p>
        <p>
          Crafted by{' '}
          <a href="https://www.linkedin.com/in/darshana-badgujar-1302631a7" target="_blank" rel="noopener noreferrer">
            <strong>Darshana Badgujar</strong>
          </a>
        </p>
      </footer>

      {open && (
        <div className="pop-bg noprint" onClick={() => setOpen(null)}>
          <div className="pop" role="dialog" aria-label={open} onClick={e => e.stopPropagation()}>
            <button className="close" aria-label="Close" onClick={() => setOpen(null)}>✕</button>
            <h3>{open}</h3>
            {INFO[open].map(text => <p key={text}>{text}</p>)}
          </div>
        </div>
      )}
    </>
  );
}