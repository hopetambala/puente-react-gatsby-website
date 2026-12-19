import React, { useEffect, useRef } from "react"

// Givebutter's widget.js (loaded in Layout) sizes iframe[name="givebutter"]
// only once, when the page first loads. A page reached through a Gatsby
// <Link> mounts its iframe after that, so the iframe keeps the browser's
// default 150px height and clips the form under "Choose amount". Attach the
// resizer to this iframe on mount so it sizes no matter how the visitor got here.
const GivebutterEmbed = ({ src, title, className }) => {
  const iframeRef = useRef(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return undefined

    const attach = () => {
      // iFrameResize is the iframe-resizer global that widget.js defines.
      if (!iframe.iFrameResizer && typeof window.iFrameResize === "function") {
        window.iFrameResize({ checkOrigin: false }, iframe)
      }
    }

    attach()
    // Retry once the embed loads, in case widget.js was still loading at mount.
    iframe.addEventListener("load", attach)
    return () => {
      iframe.removeEventListener("load", attach)
      if (iframe.iFrameResizer) iframe.iFrameResizer.removeListeners()
    }
  }, [src])

  return (
    <iframe
      ref={iframeRef}
      title={title}
      src={src}
      className={className}
      name="givebutter"
      frameBorder="0"
      scrolling="no"
      allow="payment"
    />
  )
}

export default GivebutterEmbed
