const Header = () => {
  return (
    <header className="border-2 px-6 py-9 flex justify-between items-center">
      <div className="w-40 ">
        <img src="/images/logo-bookmark.svg" alt="Page Logo" />
      </div>

      <button type="button" className="cursor-pointer">
        <img src="/images/icon-hamburger.svg" alt="Hamburger Menu" />
      </button>

      <nav className="px-6 fixed inset-0 bg-blue950 text-white">
        <div className="py-9 flex justify-between items-center">
          <div className="w-40 text-white">
            <img src="/images/logo-bookmark.svg" alt="Page Logo" />
          </div>
          <button type="button" >
            <img src="/public/images/icon-close.svg" alt="Close-icon" />
          </button>
        </div>
        <hr />

        <ul>
          <li>FEATURES</li>
          <hr />
          <li>PRICING</li>
          <hr />
          <li>CONTACT</li>
					<hr />
        </ul>

        <button type="button">
          LOGIN
        </button>

				<div>
					<div>
						<img src="/public/images/icon-facebook.svg" alt="Facebook" />
					</div>
					<div>
						<img src="/public/images/icon-twitter.svg" alt="X" />
					</div>
				</div>
      </nav>
    </header>
  );
};

export default Header;
