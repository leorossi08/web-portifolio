export const BrazilFlag = ({
  className = "inline-block h-3 w-[18px] rounded-[2px] shrink-0",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 16"
    className={className}
    aria-hidden="true"
  >
    <rect width="24" height="16" fill="#009739" />
    <polygon points="12,2 22,8 12,14 2,8" fill="#fedd00" />
    <circle cx="12" cy="8" r="3" fill="#002776" />
  </svg>
);

export const EUFlag = ({
  className = "inline-block h-3 w-[18px] rounded-[2px] shrink-0",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 16"
    className={className}
    aria-hidden="true"
  >
    <rect width="24" height="16" fill="#003399" />
    <g fill="#ffcc00">
      <circle cx="12" cy="3.5" r="0.7" />
      <circle cx="14.25" cy="4.1" r="0.7" />
      <circle cx="15.9" cy="5.75" r="0.7" />
      <circle cx="16.5" cy="8" r="0.7" />
      <circle cx="15.9" cy="10.25" r="0.7" />
      <circle cx="14.25" cy="11.9" r="0.7" />
      <circle cx="12" cy="12.5" r="0.7" />
      <circle cx="9.75" cy="11.9" r="0.7" />
      <circle cx="8.1" cy="10.25" r="0.7" />
      <circle cx="7.5" cy="8" r="0.7" />
      <circle cx="8.1" cy="5.75" r="0.7" />
      <circle cx="9.75" cy="4.1" r="0.7" />
    </g>
  </svg>
);
