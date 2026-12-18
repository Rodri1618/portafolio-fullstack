import './AmbientBackground.css';

/**
 * Minimalist ambient wash that softly reflects the active theme without visual noise.
 */
const AmbientBackground = () => {
  return (
    <div className="ambient-bg-root" aria-hidden="true">
      <div className="ambient-top-wash" />
    </div>
  );
};

export default AmbientBackground;
