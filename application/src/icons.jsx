const paths = {
  home: "M4 11.5 12 5l8 6.5V21h-5v-6H9v6H4v-9.5Z",
  wallet:
    "M3.5 6.5h15A2.5 2.5 0 0 1 21 9v9a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 1 18V9a2.5 2.5 0 0 1 2.5-2.5Zm13 5h4v4h-4a2 2 0 0 1 0-4Z M4 6.5V4h13v2.5",
  pay: "M4 8h16v10H4V8Zm3 3h4m4 0h2m-9 4h8",
  trophy:
    "M8 4h8v2h3v2a5 5 0 0 1-4 4.9V15l2 2v2H7v-2l2-2v-2.1A5 5 0 0 1 5 8V6h3V4Zm0 4H7a3 3 0 0 0 1 2.2V8Zm8 0v2.2A3 3 0 0 0 17 8h-1Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0H5Z",
  bell:
    "M18 16H6l1.5-2V10a4.5 4.5 0 0 1 9 0v4L18 16Zm-4 2a2 2 0 0 1-4 0",
  plus: "M12 5v14M5 12h14",
  piggy:
    "M5 13a5 5 0 0 1 5-5h4a4 4 0 0 1 4 4h2v3h-2.2a5 5 0 0 1-4.8 4H9v-2H6v-2H4v-2h1Zm4-2h.1",
  split: "M7 6h6v4M13 6l-2-2m2 2-2 2M17 18h-6v-4m0 4 2 2m-2-2 2-2",
  send: "M4 5l16 7-16 7 3-7-3-7Zm3 7h8",
  phone:
    "M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 15h2",
  plane: "M3 12 21 4l-6 16-4-7-8-1Z",
  mouse:
    "M12 3a5 5 0 0 1 5 5v5a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5Zm0 0v6",
  lock:
    "M7 10V8a5 5 0 0 1 10 0v2M6 10h12v10H6V10Zm6 4v3",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  search: "m20 20-4.5-4.5M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z",
  reminder:
    "M18 16H6l1.5-2V10a4.5 4.5 0 0 1 9 0v4L18 16Zm-4 2a2 2 0 0 1-4 0M4 5l2-2m14 2-2-2",
  shield:
    "M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Zm0 5v8m-3-4h6",
};

export function Icon({ name, size = 24, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
