import { useState } from 'react'
import Button from './Button.jsx'
import Logo from './Icon'
import imageUrl from '../imageUrl'

const Footer = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('false');
  const [errMsg, setErrMsg] = useState('');
  const [display, setDisplay] = useState('hidden');
  const [displayCon, setDisplayCon] = useState('');

  // const emailErr = document.getElementById('emailErr');
  // const emailIcon = document.getElementById('emailIcon');

  function errDisplay () {
    error;
    setError(false);
    setDisplayCon('bg-red400 rounded');
    setDisplay('block');
  }


  function emailChange (e) {
    let emailValue = e.target.value.trim();
    emailValue = emailValue.toLowerCase();

    setEmail(emailValue);

    // 1. Check that the email isn't empty
    if (emailValue === '') {
      errDisplay();
      setErrMsg('Email can not be empty');
      return;
    }

    // 2. Check for spaces anywhere in the email

    if (/\s/.test(emailValue)) {
      errDisplay();
      setErrMsg('Email cannot contain spaces.');
      return;     
    }

    // 3. Check that there is exactly one @ symbol
    const atCount = (emailValue.match(/@/g) || []).length;

    if (atCount !== 1) {
      errDisplay();
      setErrMsg('Email must contain exactly one @ symbol.')
      return;
    }

    // 4. Split the email around the @ symbol
    const [localPart, domain] = emailValue.split("@");

    // Make sure there are characters before and after @
    if (localPart === "") {
      errDisplay();
      setErrMsg('Enter something before the @ symbol.')
      return;
    }

    if (domain === "") {
      errDisplay();
      setErrMsg('Enter a domain after the @ symbol.')
      return;
    }

    // 5. Make sure the domain contains a dot
    if (!domain.includes(".")) {

      errDisplay();
      setErrMsg('Email domain must contain a dot.');
      return;
    }

    // 6. Make sure there is text before the dot
    const [domainName, extension] = domain.split(".");

    if (!domainName || !extension) {
      errDisplay();
      setErrMsg('Enter a valid email domain.');
      return;
    }

    // 7. Check for invalid characters
    const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/;

    if (!emailRegex.test(emailValue)) {
      errDisplay();
      setErrMsg("Whoops, make sure it's an email");
      return;
    }
    
    // 8. Prevent domain from starting or ending with a hyphen
    if(
        domain.startsWith("-") ||
        domain.endsWith("-") ||
        domain.includes(".-") ||
        domain.includes("-.")
      ) {

      errDisplay();
      setErrMsg("Invalid domain name.");
      return;
    }

    // 9. Check that the extension has at least 2 characters
    if (extension.length < 2) {

      errDisplay();
      setErrMsg("Email domain extension is too short.");
      return
    }

    // Everything passed
    setError(true);
    setDisplayCon('');
    setErrMsg('');
    setDisplay('hidden');
  }

  function handleSumbit (e) {
    e.preventDefault ();
    if (email === '') {
      errDisplay();
      setErrMsg("Enter a valid email");
    }
    setEmail('');
  }

  return (
    <footer className=" text-white bg-blue600 text-center font-rubik">
      <div className='pt-20 pb-15 px-7 sm:px-20 lg:w-[50%] lg:mx-auto'>
        <div>
          <h4 className='my-2 uppercase text-sm tracking-widest font-medium'>
            35,000+ already joined
          </h4>
          <p className='mb-8 font-bold text-xl leading-[1.2] lg:text-3xl'>
            Stay up-to-date with what we’re doing
          </p>
        </div>

        <form noValidate onSubmit={handleSumbit} className='lg:flex lg:gap-5'>
          <div className={`relative mb-5 text-left p-0.5 lg:mb-0 lg:w-full ${displayCon}`}>
          
            <input
              type="text"
              value={email}
              onChange={emailChange}
              placeholder="Enter your email address"
              className=' bg-white text-blue700 p-3 rounded w-full '
            />

            <div className={`${display} absolute top-3 right-3 w-6`} id='errorIcon'>
              <img src={imageUrl('icon-error.svg')} alt="" />
            </div>
            <p className={`${display} text-sm p-2 italic font-medium`} >
              {errMsg}
            </p>
          </div>  

          <div className='lg:w-[40%]'>
            <Button type='submit' text='Contact Us' style={`font-bold p-4 bg-red400 ${display === 'block' ? 'hidden' : 'block'}`}/>
          </div>
        </form>
      </div>

      <div className='bg-blue950 py-8 px-25 lg:flex lg:justify-between lg:items-center'>
        <div className='lg:flex lg:items-center lg:gap-20'>
          <div className='sm:w-70 mx-auto lg:mx-0'>
            <Logo text='white' circle={'hsl(231, 69%, 60%)'}/>
          </div>
          <ul className="text-center font-Rubik font-normal text-lg my-2 [&>li]:py-3 [&>li]:cursor-pointer [&>li]:transition-transform [&>li]:duration-300 [&>li]:ease [&>li]:hover:scale-110 [&>li]:hover:[text-shadow:0_0_1rem_white]
          lg:flex lg:gap-10" >
            <li>FEATURES</li>
            <li>PRICING</li>
            <li>CONTACT</li>
          </ul>
        </div>

        <div className='flex items-center justify-center gap-8 transition-transform duration-300 ease [&>div]:hover:scale-110'>
					<div>
						<img src={imageUrl('icon-facebook.svg')} alt="Facebook" />
					</div>

					<div>
						<img src={imageUrl('icon-twitter.svg')} alt="X" />
					</div>
				</div>
      </div>
    </footer>
  )
}

export default Footer