import Button from "./Button"

const Card = ({imgSrc="/public/images/logo-chrome.svg",
							 title="Add to Chrome",
							 version="64"
}) => {
  return (
    <div className="rounded-lg mx-6 flex flex-col shadow-xl shadow-blue600/40 mb-15">
      <div className="px-8 pb-6 pt-10 border-blue700">
				<div className="w-20 mx-auto mb-6">
					<img src={imgSrc} alt="Card Image" />
				</div>

				<h4 className="text-blue950 font-medium text-xl">{title}</h4>
				<p className="text-blue700 my-2 text-sm">Minimum version {version}</p>
			</div>
			
			<div>
				<img src="/public/images/bg-dots.svg" alt="" />
			</div>
			
			<Button bgColor="bg-blue600" text="Add & Install Extension" className="my-5 mx-6" />
			
    </div>
  )
}

export default Card