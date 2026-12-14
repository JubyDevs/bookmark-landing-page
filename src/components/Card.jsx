import Button from "./Button"
import imageUrl from "../imageUrl"

const Card = ({imgSrc=imageUrl('logo-chrome.svg'),
							 title="Add to Chrome",
							 version="64",
							 style
}) => {
  return (
    <div className={`sm:max-w-96 sm:mx-auto lg:mx-0 rounded-lg mx-6 flex flex-col shadow-xl shadow-blue600/40 mb-15 transition-transform duration-300 ease-in hover:scale-105 ${style}`}>
      <div className="px-8 pb-6 pt-10 border-blue700">
				<div className="w-20 mx-auto mb-6">
					<img src={imgSrc} alt="Card Image" />
				</div>

				<h4 className="text-blue950 font-medium text-xl">{title}</h4>
				<p className="text-blue700 my-2 text-sm">Minimum version {version}</p>
			</div>
			
			<div>
				<img src={imageUrl('bg-dots.svg')} alt="" />
			</div>
			
			<div className="m-6">
				<Button text="Add & Install Extension"
								style="font-bold text-white bg-blue600 py-4" />
			</div>
			
    </div>
  )
}

export default Card