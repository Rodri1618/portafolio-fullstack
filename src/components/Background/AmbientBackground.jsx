import './AmbientBackground.css';

const AmbientBackground = () => {
  return (
    <div className="ambient-bg-root" aria-hidden="true">
      <div className="ambient-grid-pattern" />
      <div className="ambient-top-wash" />
      <div className="ambient-orb ambient-orb-cobalt" />
      <div className="ambient-orb ambient-orb-cyan" />
      <div className="ambient-orb ambient-orb-emerald" />
      <div className="ambient-orb ambient-orb-amber" />
    </div>
  );
};

export default AmbientBackground;
