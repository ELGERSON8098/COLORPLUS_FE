import logo from '../img/logo-colorplus.png';

// Logo animado de la portada: la pistola gira a su lugar y "pinta" la palabra ColorPlus
export const HeroLogo = () => (
  <div className="hero-logo" role="img" aria-label="ColorPlus">
    <span className="hero-logo__art" aria-hidden="true">
      <img className="hero-logo__layer hero-logo__word" src={logo} alt="" width="1200" height="594" />
      <span className="hero-logo__mist" />
      <img className="hero-logo__layer hero-logo__gun" src={logo} alt="" width="1200" height="594" />
    </span>
  </div>
);

export default HeroLogo;
