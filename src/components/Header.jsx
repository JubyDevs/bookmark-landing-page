import {useState, useEffect} from 'react'
import Logo from './Icon'
import Button from './Button'
import imageUrl from '../imageUrl'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect (() => {
    if(isOpen){
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header className="px-6 py-9 
                      flex justify-between items-center
                      sm:px-10
                      lg:p-20">
      <div className="w-40 lg:w-60">
        <img src={imageUrl('logo-bookmark.svg')} alt="Page Logo" />
      </div>

      <button type="button" className={`cursor-pointer 
                                        transition-transform duration-300 ease hover:scale-110 
                                        ${isOpen ? 'hidden' : 'block'}
                                        sm:hidden`} onClick={() => setIsOpen(!isOpen)}>
        <img src={imageUrl('icon-hamburger.svg')} alt="Hamburger Menu" />
      </button>

      <nav className='hidden sm:flex gap-4 items-center lg:gap-15'>
        <ul className='flex gap-4 text-blue950 text-sm
                      [&>li]:cursor-pointer [&>li]:transition-transform [&>li]:duration-300 [&>li]:ease [&>li]:hover:scale-110
                      lg:gap-10 lg:text-lg lg:[&>li]:hover:font-bold'>
          <li>FEATURES</li>
          <li>PRICES</li>
          <li>CONTACT</li>
        </ul>

        <Button text='LOGIN' style='px-6 py-2 bg-red400 text-white lg:text-lg'/>
      </nav>

      <nav className={`px-6 
                      fixed inset-0 z-1000
                      bg-blue950/90 text-white 
                      flex flex-col justify-between
                      transition-opacity duration-500  
                      ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
                      `}>
        <div>
          <div className="py-9 flex justify-between items-center">
            <div className="w-40">
              <Logo text='white' accent='hsl(229, 31%, 21%)' circle={'white'} />             
            </div>

            <button type="button" className='cursor-pointer transition-transform duration-300 ease hover:scale-120' onClick={() => setIsOpen(!isOpen)}>
              <img src={imageUrl('icon-close.svg')} alt="Close-icon" />
            </button>
          </div>
          <ul className="text-center font-Rubik font-normal text-lg my-2 [&>li]:py-4 [&>li]:cursor-pointer [&>li]:transition-transform [&>li]:duration-300 [&>li]:ease [&>li]:hover:scale-110 [&>li]:hover:[text-shadow:0_0_1rem_white]" >
            <hr />
            <li>FEATURES</li>
            <hr />
            <li>PRICING</li>
            <hr />
            <li>CONTACT</li>
            <hr />
          </ul>

          <Button text='LOGIN' style='font-bold p-2 text-lg my-5 transition-transform duration-300 ease hover:bg-blue950 hover:scale-105 border-2 rounded-lg shadow-none'/>
        </div>

				<div className='flex items-center justify-center gap-8 mb-10 transition-transform duration-300 ease [&>div]:hover:scale-110'>
					<div>
						<img src={imageUrl('icon-facebook.svg')} alt="Facebook" />
					</div>
					<div>
						<img src={imageUrl('icon-twitter.svg')} alt="X" />
					</div>
				</div>
      </nav>
    </header>
  );
};

export default Header;
