// import {useState} from 'react'
import Button from "./Button"
import Card from "./Card"
import Faq from "./Faq"

const Main = () => {
  return (
    <main className="font-rubik sm:text-xl">
      <section className="mb-35">
        <div className="relative">
          <div className="relative z-10">
            <img src="/public/images/illustration-hero.svg" alt="Hero Image" />
          </div>
          <div className="absolute bottom-0 right-0 z-1 w-[80%] h-[80%] rounded-l-full bg-blue600">
          </div>
        </div>

				<div className="text-center py-4 px-6">
					<h1 className="text-3xl font-bold text-blue950 my-4">
						A Simple Bookmark Manager
					</h1>
					<p className="text-blue950 mb-6">
						A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.
					</p>
					<div className="flex items-center justify-center gap-4">
						<Button text="Get it on Chrome" style="font-bold bg-blue600 text-white py-4"/>
						<Button text="Get it on Firefox" style="font-bold text-blue950 py-4"/>
					</div>
				</div>
      </section>

			<section className="px-6 mb-35 text-blue950 text-center">
				<div>
					<h2 className="text-xl font-bold sm:text-2xl">
						Features
					</h2>

					<p className="text-center text-blue700 text my-3">
						Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go.
					</p>
				</div>

				<ul className="my-10 [&>li]:py-4 [&>li]:cursor-pointer [&>li]:relative [&>li]:hover:text-red400">
					<hr />
					<li className="relative font-medium">
						Simple Bookmarking		
					</li>
					<div className="border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto "></div>
					<hr />

					<li>
						Speedy Searching
					</li>
					<div className="hidden border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto "></div>
					<hr />

					<li>
						Easy Sharing
					</li>
					<div className="hidden border-2 mt-2 rounded w-35 border-red400 bg-red400 mx-auto "></div>
					<hr />
				</ul>

				<div className="my-18 sm:mb-30">
					<div className="relative">
						<div className="relative z-10">
							<img src="/public/images/illustration-features-tab-1.svg" alt="Hero Image" />
						</div>
						<div className="absolute top-[17%] left-[-10%] z-1 w-[90%] h-full rounded-r-full bg-blue600">
						</div>
					</div>
				</div>

				<div>
					<h3 className="font-medium text-2xl my-5 sm:text-3xl">
						Bookmark in one click
					</h3>
					<p className="text-blue700">
						Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.
					</p>
				</div>
			</section>

			<section className="text-center px-6">
				<div>
					<h3 className="text-2xl my-4 font-medium text-blue950 sm:text-3xl">
						Download the extension
					</h3>
					<p className="text-blue700 mb-20">
						We’ve got more browsers in the pipeline. Please do let us know if you’ve got a favourite you’d like us to prioritize.
					</p>

					<Card />
					<Card imgSrc="/public/images/logo-firefox.svg" title="Add to Firefox" version="55"/>
					<Card imgSrc="/public/images/logo-opera.svg" title="Add to Opera" version="46"/>
				</div>

				<div className="px-2 mb-30">
					<h4 className="font-medium text-2xl text-blue950 sm:text-3xl">Frequently Asked Questions</h4>
					<p className="text-blue700 my-6">
						Here are some of our FAQs. If you have any other questions you’d like answered please feel free to email us.
					</p>

					<Faq />

					<div className="w-35 mx-auto">
						<Button text="More Info" style='font-bold text-white p-4 bg-blue600 text-xl'/>
					</div>
				</div>
			</section>
    </main>
	)
}

export default Main