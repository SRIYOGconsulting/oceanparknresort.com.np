import { useEffect, useRef, useState } from "react";

export default function SkeletonImage({
    className = "",
    alt = "",
    onLoad,
    onError,
    ...rest
}) {
    const ref = useRef(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const img = ref.current;
        if (img?.complete && img.naturalWidth > 0) setLoaded(true);
    }, []);

    return (
        <img
            ref={ref}
            className={`skel-img${
                loaded ? " is-loaded" : ""
            } ${className}`.trim()}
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
