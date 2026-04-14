type AppBackgroundProps = {
  backgroundStill: string
  backgroundVideo: string
}

function AppBackground({ backgroundStill, backgroundVideo }: AppBackgroundProps) {
  return (
    <>
      <div className="bg-video" aria-hidden>
        <video
          className="bg-video-media"
          autoPlay
          muted
          loop
          playsInline
          poster={backgroundStill}
          preload="metadata"
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
        <div className="bg-video-overlay" />
      </div>
      <div className="bg-grid" />
      <div className="bg-lights">
        <span />
        <span />
        <span />
      </div>
      <div className="bg-3d-objects" aria-hidden>
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="frame frame-1" />
        <span className="frame frame-2" />
      </div>
    </>
  )
}

export default AppBackground
