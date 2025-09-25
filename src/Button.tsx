import React from "react";

type ButtonProps = {
  text: string;
  handleClick: () => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function Button({ text, handleClick, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className="cursor-pointer p-2 bg-blue-300 rounded-3xl text-grey-900 hover:bg-blue-700 hover:text-white transition-colors duration-300"
      onClick={handleClick}
      {...rest}
    >
      {text}
    </button>
  );
}

export default Button;
