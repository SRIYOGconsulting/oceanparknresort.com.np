import { useEffect, useRef, useState } from "react";

/**
 * Drop-in <img> that shows a shimmering placeholder until the photo has loaded.
 * Pass the same props you would pass to <img>. The placeholder is the image's own
 * background, so it fills whatever box the image already occupies.
 */
export default function SkeletonImage({
    className = "",
    alt = "",
    onLoad,
    onError,
    ...rest
}) {
    const ref = useRef(null);
    const [loaded, setLoaded] = useState(false);

    // Cached images can finish before React attaches onLoad
    useEffect(() => {
        const img = ref.current;
        if (img?.complete && img.naturalWidth > 0) setLoaded(true);
    }, []);

    return (
        <img
            ref={ref}
            className={`skel-img${loaded ? " is-loaded" : ""} ${className}`.trim()}
            alt={alt}
            onLoad={(e) => {
                setLoaded(true);
                onLoad?.(e);
            }}
            onError={(e) => {
                setLoaded(true);
                onError?.(e);
            }}
            {...rest}
        />
    );
}
