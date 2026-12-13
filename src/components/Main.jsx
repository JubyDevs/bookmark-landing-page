import {useState} from 'react'
import Button from "./Button"
import Card from "./Card"
import Faq from "./Faq"

const Main = () => {

	let [imgSrc, setImgSrc] = useState('/public/images/illustration-features-tab-1.svg');

	let [h3, setH3] = useState('Bookmark in one click');

	let [text, setText] = useState('Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.');

	const tabs = [
	{
		id: 1,
		tabName : 'Simple Bookmarking',
		imgSrc : '/public/images/illustration-features-tab-1.svg',
		h3 : 'Bookmark in one click',
		text: 'Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.'
	},{
		id: 2,
		tabName: 'Speedy Searching',
		imgSrc: '/public/images/illustration-features-tab-2.svg',
		h3: 'Intelligent search',
		text: 'Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.'
	},{
		id: 3,
		tabName: 'Share your bookmarks',
		imgSrc: '/public/images/illustration-features-tab-3.svg',
		h3: 'Share your bookmarks',
		text: 'Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.'
		}]

	const [activeTab, setActiveTab] = useState(tabs[0]);

	function changeTab (tab) {
		setActiveTab(tab)
		setImgSrc(tab.imgSrc)
		setH3(tab.h3)
		setText(tab.text)
	}

  return (
    <main className="font-rubik sm:text-xl">
      <section className="mb-35 lg:flex lg:flex-row-reverse lg:pl-20">
        <div className="relative">
          <div className="relative z-10">
            <img src="/public/images/illustration-hero.svg" alt="Hero Image" />
          </div>
          <div className="absolute bottom-0 right-0 z-1 w-[80%] h-[80%] rounded-l-full bg-blue600">
          </div>
        </div>

				<div className="text-center py-4 px-6 sm:my-10 lg:w-1/2">
					<h1 className="text-3xl font-bold text-blue950 my-4 lg:text-left lg:text-5xl lg:my-2">
						A Simple Bookmark Manager
					</h1>
					<p className="text-blue950 mb-6 lg:text-left lg:text-lg">
						A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.
					</p>

					<div className="flex items-center justify-center gap-4 sm:gap-8 sm:mt-10 lg:w-[75%]">
						<Button text="Get it on Chrome" style="font-bold bg-blue600 text-white py-4 lg:text-sm"/>
						<Button text="Get it on Firefox" style="font-bold text-blue950 py-4 lg:text-sm" />
					</div>
				</div>
      </section>

			<section className="px-6 mb-35 text-blue950 text-center">
				<div className="lg:w-[60%] lg:mx-auto">
					<h2 className="text-xl font-bold sm:text-2xl lg:text-4xl">
						Features
					</h2>

					<p className="text-center text-blue700 text my-3 lg:text-2xl">
						Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go.
					</p>
				</div>

				<ul className="my-10">

					{/* <hr className="lg:hidden"/>					
					<div>
						<div className="lg:text-2xl lg:py-6 lg:px-10">
							<li className="font-medium transition-transform duration-300 ease scale-100 hover:scale-105"
							key={tabs.id}
							>
								Simple Bookmarking
							</li>
						</div>
						<div className="border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto lg:w-full"></div>
					</div>
					<hr className="lg:hidden"/>

					<div>
						<div className="lg:text-2xl lg:py-6 lg:px-10">
							<li className="transition-transform duration-300 ease scale-100 hover:scale-105"
							key={tabs.id}
							onClick={changeTab2}>
								Speedy Searching
							</li>
						</div>
						<div className="hidden border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto lg:w-full"></div>
					</div>
					<hr className="lg:hidden"/>

					<div>
						<div className="lg:text-2xl lg:py-6 lg:px-10">
							<li className="transition-transform duration-300 ease scale-100 hover:scale-105"
							>
								Easy Sharing
							</li>
						</div>
						<div className="hidden border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto lg:w-full"></div>
					</div> */}

					<div className='[&>li]:py-4 [&>div]:cursor-pointer [&>li]:hover:text-red400 
					lg:flex lg:items-center lg:justify-center lg:[&>li]:py-0 lg:mt-30'>
						<hr className="lg:hidden"/>

						{tabs.map((tab) => (
							<div key={tab.id}>
								<div className="lg:text-2xl py-3 lg:py-6 lg:px-10">
									<li className={`transition-transform duration-300 ease ${activeTab.id === tab.id ? 'font-medium hover:none' : 'hover:text-red400 hover:scale-105'}`}
									onClick={() => changeTab(tab)}>
										{tab.tabName}
									</li>
								</div>
								{activeTab.id === tab.id && (
									<div key={tab.id} className="animate-underline border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto lg:w-full "></div>
								)}
								<hr className="lg:hidden"/>
							</div>
						))}
					</div>
					<hr className='w-[70%] mx-auto hidden lg:block'/>
				</ul>
				

				<div className="lg:flex w-full lg:h-auto">
					<div className="my-18 sm:mb-30 lg:w-[50%]">
						<div className="relative lg:pl-20">
							<div className="relative z-10">
								<img src={imgSrc} alt="Hero Image" />
							</div>
							<div className="absolute top-[17%] left-[-10%] z-1 w-[90%] h-full rounded-r-full bg-blue600">
							</div>
						</div>
					</div>

					<div className="lg:text-left lg:w-[50%] lg:pt-35 lg:px-20">
						<h3 className="font-medium text-2xl my-5 sm:text-3xl">
							{h3}
						</h3>
						<p className="text-blue700 lg:mb-10">
							{text}
						</p>
						<div className="w-35 hidden lg:block">
							<Button text="More Info" style='font-bold text-white p-4 bg-blue600 text-xl'/>
						</div>
					</div>
				</div>
			</section>

			<section className="text-center px-6">
				<div>
					<h3 className="text-2xl my-4 font-medium text-blue950 sm:text-3xl">
						Download the extension
					</h3>
					<p className="text-blue700 mb-20 lg:w-[50%] lg:mx-auto">
						We’ve got more browsers in the pipeline. Please do let us know if you’ve got a favourite you’d like us to prioritize.
					</p>

					<div className="lg:flex lg:gap-10 lg:justify-center mb-30">
						<Card style={'lg:mb-50'}/>

						<Card imgSrc="/public/images/logo-firefox.svg" title="Add to Firefox" version="55" style={'lg:mt-10 lg:mb-40'}/>

						<Card imgSrc="/public/images/logo-opera.svg" title="Add to Opera" version="46" style={'lg:mt-20 lg:mb-30'}/>
					</div>
				</div>

				<div className="px-2 mb-30 lg:w-[50%] lg:mx-auto">
					<h4 className="font-medium text-2xl text-blue950 sm:text-3xl">Frequently Asked Questions</h4>
					<p className="text-blue700 my-6 lg:mb-20">
						Here are some of our FAQs. If you have any other questions you’d like answered please feel free to email us.
					</p>

					<Faq />

					<div className="w-35 mx-auto lg:mt-20">
						<Button text="More Info" style='font-bold text-white p-4 bg-blue600 text-xl'/>
					</div>
				</div>
			</section>
    </main>
	)
}

export default Main