
const Button = ({bgColor="bg-white",
                 textColor="text-white",
                 text="click me"}) => {
  return (
    <button
    className={`${bgColor} ${textColor} font-medium px-2.5 py-3 rounded cursor-pointer transition-transform duration-300 ease hover:scale-105 shadow-md shadow-blue600/50`}>
        {text}
    </button>
  )
}

export default Button