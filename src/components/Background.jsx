import SITE from "../content.js";

// Looping video fixed behind the whole page.
export default function Background({ fallbackColor }) {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10" style={{ backgroundColor: fallbackColor }}>
      {SITE.background && (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
          style={{ filter: "brightness(1.05) saturate(1.1)" }}
        >
          <source src={SITE.background} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FFF5E6]/15" />
    </div>
  );
}
