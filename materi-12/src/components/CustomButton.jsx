function CustomButton({ children, variant = "primary", className = "", ...rest }) {
  return (
    <button
      type="button"
      className={`custom-btn btn-${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

export default CustomButton;