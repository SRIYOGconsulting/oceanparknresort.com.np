import React from "react";
import "./FloatingButton.css";

const FloatingButton = () => {
    return (
        <div className="floating-contact">
            <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="floating-contact__btn"
            >
                <img src="/whatsapp.svg" alt="" srcset="" width={"52"} />
            </a>

            <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="floating-contact__btn"
            >
                <img src="/phone.svg" alt="" srcset="" width={"52"} />
            </a>
        </div>
    );
};

export default FloatingButton;
