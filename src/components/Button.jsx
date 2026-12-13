
const Button = ({ type="button",
                 text="click me",
                 style}) => {
  return (
    <button
    type={type}
    className={`w-full rounded cursor-pointer transition-transform duration-300 ease hover:scale-105 shadow-md shadow-blue600/50 text-sm lg:text-sm ${style}`}>
        {text}
    </button>
  )
}

export default Button