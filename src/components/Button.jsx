
const Button = ({ type="button",
                 bgColor="bg-white",
                 textColor="text-white",
                 text="click me",
                 className}) => {
  return (
    <button
    type={type}
    className={`${bgColor} ${textColor} font-medium px-2.5 py-3 rounded cursor-pointer transition-transform duration-300 ease hover:scale-105 shadow-md shadow-blue600/50 ${className}`}>
        {text}
    </button>
  )
}

export default Button