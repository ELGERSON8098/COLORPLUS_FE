import logo from '../img/logo-colorplus.png';

export const Logo = ({ size = 'md' }) => (
  <img className={`logo logo--${size}`} src={logo} alt="ColorPlus" width="1200" height="594" />
);

export default Logo;
