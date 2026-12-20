import styled from "styled-components";
import Link
 from "next/link";
type Contact = {
  name: string;
  telegramLink: string;
  facebookLink: string;
  linkinLink: string;
};

export const contacts: Contact[] = [
    {
      name: "Sreynet",
      telegramLink: "https://t.me/sreynetmon",
      facebookLink: "https://www.facebook.com/share/1Dr7oqwk2Y/?mibextid=wwXIfr",
      linkinLink: "https://www.linkedin.com/in/mon-sreynet-a80774257?trk=contact-info",
    },
     {
      name: "Dalin",
      telegramLink: "https://t.me/Lyn1905",
      facebookLink: "https://t.me/Lyn1905",
      linkinLink: "https://www.linkedin.com/in/dalin-tip-656b542b4/",
    },
    {
      name: "Lida",
      telegramLink: "https://t.me/hor_vanlyda",
      facebookLink: "https://www.facebook.com/share/1CaKn9v48V/?mibextid=wwXIfr",
      linkinLink: "https://www.linkedin.com/in/vanlyda-hor-371683331",
    },
     {
      name: "Ly",
      telegramLink: "https://t.me/siengsweetheart",
      facebookLink: "https://www.facebook.com/share/18kHtkUrAt/",
      linkinLink: "https://www.linkedin.com/in/dong-siengly-2256a531a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      name: "Vanna",
      telegramLink: "https://t.me/namvanna",
      facebookLink: "https://www.facebook.com/vann.na.12532364",
      linkinLink: "https://www.linkedin.com/in/vanna-nam-978688348",
    },
     {
      name: "Seima",
      telegramLink: "https://t.me/FranklinXdd",
      facebookLink: "https://www.facebook.com/franklinxddddd/",
      linkinLink: "https://www.linkedin.com/in/seima-a123bc",
    },
    {
      name: "Sarin",
      telegramLink: "https://t.me/PP_CheavSarin",
      facebookLink: "https://www.facebook.com/share/18PwkVRozc/?mibextid=wwXIfr",
      linkinLink: "https://www.linkedin.com/in/cheav-saren-543928302/",
    },
    {
      name: "Vid",
      telegramLink: "https://t.me/Devid1024",
      facebookLink: "https://www.facebook.com/loemdevid007?mibextid=wwXIfr&mibextid=wwXIfr",
      linkinLink: "https://www.linkedin.com/in/devid-loem-1ab90a2b9 ",
    },
    {
      name: "Tik",
      telegramLink: "https://t.me/black_crow27",
      facebookLink: "https://www.facebook.com/mormputhtik.puthtik/",
      linkinLink: "https://www.linkedin.com/in/morm-puthtik-791741367",
    },
  ];

const Contact = ({ contact }: { contact: Contact }) => {


  return (
    <StyledWrapper>
      <div className="tooltip-container">
        <div className="button-content">
          <svg
            className="share-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={24}
            height={24}
          >
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92zM18 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM6 13c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm12 7.02c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
          </svg>
        </div>

          <div  className="tooltip-content">
            <div  className="social-icons">
              <Link target="_blank" href={contact.telegramLink} className="social-icon telegram">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="none" fillRule="evenodd">
                    <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
                    <path
                      fill="currentColor"
                      d="M19.777 4.43a1.5 1.5 0 0 1 2.062 1.626l-2.268 13.757c-.22 1.327-1.676 2.088-2.893 1.427c-1.018-.553-2.53-1.405-3.89-2.294c-.68-.445-2.763-1.87-2.507-2.884c.22-.867 3.72-4.125 5.72-6.062c.785-.761.427-1.2-.5-.5c-2.302 1.738-5.998 4.381-7.22 5.125c-1.078.656-1.64.768-2.312.656c-1.226-.204-2.363-.52-3.291-.905c-1.254-.52-1.193-2.244-.001-2.746z"
                    />
                  </g>
                </svg>
              </Link>
              <Link target="_blank" href={contact.facebookLink} className="social-icon facebook">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width={10}
                  height={10}
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link>
              <Link target="_blank" href={contact.linkinLink} className="social-icon linkedin">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width={10}
                  height={10}
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </Link>
            </div>
          </div>

      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  /* Container Styles */
  .tooltip-container {
    position: relative;
    display: inline-block;
    font-family: "Arial", sans-serif;
    overflow: visible;
  }

  /* Button Styles */
  .button-content {
    display: flex;

    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #6e8efb, #a777e3);
    color: white;
    padding: 8px;
    border-radius: 50%;
    cursor: pointer;
    transition:
      background 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),
      transform 0.3s ease,
      box-shadow 0.4s ease;
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
    position: relative;
    z-index: 10;
    overflow: hidden;
  }

  .button-content::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(
      135deg,
      rgba(110, 142, 251, 0.4),
      rgba(167, 119, 227, 0.4)
    );
    filter: blur(15px);
    opacity: 0;
    transition: opacity 0.5s ease;
    z-index: -1;
  }

  .button-content::after {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.3) 0%,
      rgba(255, 255, 255, 0) 70%
    );
    transform: scale(0);
    transition: transform 0.6s ease-out;
    z-index: -1;
  }

  .button-content:hover::before {
    opacity: 1;
  }

  .button-content:hover::after {
    transform: scale(1);
  }

  .button-content:hover {
    background: linear-gradient(135deg, #a777e3, #6e8efb);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
    transform: translateY(-4px) scale(1.03);
  }

  .button-content:active {
    transform: translateY(-2px) scale(0.98);
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
  }

  .text {
    font-size: 18px;
    font-weight: 600;
    margin-right: 12px;
    white-space: nowrap;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    transition: letter-spacing 0.3s ease;
  }

  .button-content:hover .text {
    letter-spacing: 1px;
  }

  .share-icon {
    fill: white;
    transition:
      transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55),
      fill 0.3s ease;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
  }

  .button-content:hover .share-icon {
    transform: rotate(180deg) scale(1.1);
    fill: #ffffff;
  }

  /* Tooltip Styles */
  .tooltip-content {
    position: absolute;
    top: 102%;
    left: 50%;
    transform: translateX(-50%) scale(0.8);
    background: white;
    border-radius: 15px;
    padding: 10px;

    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55),
      transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55),
      visibility 0.5s ease;
    z-index: 100;
    pointer-events: none;
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.9);
  }

  .tooltip-container:hover .tooltip-content {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) scale(1);
    pointer-events: auto;
  }

  /* Social Icons Styles */
  .social-icons {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .social-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    padding: 4px;
    height: 32px;
    border-radius: 50%;
    background: #f0f0f0;
    transition:
      transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55),
      background 0.3s ease,
      box-shadow 0.4s ease;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
  }

  .social-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at center,
      rgba(255, 255, 255, 0.8) 0%,
      rgba(255, 255, 255, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .social-icon:hover::before {
    opacity: 1;
  }

  .social-icon svg {
    width: 18px;
    height: 18px;
    fill: #333;
    transition:
      transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55),
      fill 0.3s ease;
    z-index: 1;
  }

  .social-icon:hover {
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
  }

  .social-icon:active {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
  }

  .social-icon:hover svg {
    transform: scale(1.2);
    fill: white;
  }

  .social-icon.telegram:hover {
    background: linear-gradient(135deg, #1da1f2, #1a91da);
  }

  .social-icon.facebook:hover {
    background: linear-gradient(135deg, #1877f2, #165ed0);
  }

  .social-icon.linkedin:hover {
    background: linear-gradient(135deg, #0077b5, #005e94);
  }

  /* Animation for Pulse Effect */
  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(110, 142, 251, 0.4);
    }
    70% {
      box-shadow: 0 0 0 20px rgba(110, 142, 251, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(110, 142, 251, 0);
    }
  }

  .button-content {
    animation: pulse 3s infinite;
  }

  /* Hover Ripple Effect */
  @keyframes ripple {
    0% {
      transform: scale(0);
      opacity: 1;
    }
    100% {
      transform: scale(4);
      opacity: 0;
    }
  }

  .button-content::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.3);
    border-radius: inherit;
    transform: scale(0);
    opacity: 0;
  }

  .button-content:active::before {
    animation: ripple 0.6s linear;
  }

  /* Tooltip Arrow */
  .tooltip-content::before {
    content: "";
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    border-width: 0 10px 10px 10px;
    border-style: solid;
    border-color: transparent transparent rgba(255, 255, 255, 0.9) transparent;
    filter: drop-shadow(0 -3px 3px rgba(0, 0, 0, 0.1));
  }

  /* Accessibility */
  .button-content:focus {
    outline: none;
    box-shadow:
      0 0 0 3px rgba(110, 142, 251, 0.5),
      0 8px 15px rgba(0, 0, 0, 0.1);
  }

  .button-content:focus:not(:focus-visible) {
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .button-content {
      padding: 12px 24px;
      border-radius: 40px;
    }

    .text {
      font-size: 16px;
    }

    .tooltip-content {
      width: 240px;
      padding: 18px;
    }

    .social-icon {
      width: 44px;
      height: 44px;
    }

    .social-icon svg {
      width: 20px;
      height: 20px;
    }
  }

  @media (max-width: 480px) {
    .button-content {
      padding: 10px 20px;
    }

    .text {
      font-size: 14px;
    }

    .tooltip-content {
      width: 200px;
      padding: 15px;
    }

    .social-icon {
      width: 40px;
      height: 40px;
    }

    .social-icon svg {
      width: 18px;
      height: 18px;
    }
  }

  /* Dark Mode Support */
  @media (prefers-color-scheme: dark) {
    .tooltip-content {
      background: rgba(30, 30, 30, 0.9);
      color: white;
    }

    .tooltip-content::before {
      border-color: transparent transparent rgba(30, 30, 30, 0.9) transparent;
    }

    .social-icon {
      background: #2a2a2a;
    }

    .social-icon svg {
      fill: #e0e0e0;
    }
  }

  /* Print Styles */
  @media print {
    .tooltip-container {
      display: none;
    }
  }

  /* Reduced Motion */
  @media (prefers-reduced-motion: reduce) {
    .button-content,
    .share-icon,
    .social-icon,
    .tooltip-content {
      transition: none;
    }

    .button-content {
      animation: none;
    }
  }

  /* Custom Scrollbar for Tooltip Content */
  .tooltip-content::-webkit-scrollbar {
    width: 6px;
  }

  .tooltip-content::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }

  .tooltip-content::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
  }

  .tooltip-content::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;

export default Contact;
