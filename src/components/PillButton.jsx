import SpringHover from './motion/SpringHover.jsx';

const PillButton = ({ as = 'a', variant = 'dark', className = '', children, ...props }) => (
  <SpringHover as={as} className={`pill-button pill-button-${variant} ${className}`.trim()} {...props}>
    {children}
  </SpringHover>
);

export default PillButton;
