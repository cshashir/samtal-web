// No "use client" — this is a server-safe SVG component

export default function SamtalLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="486 224 146 146"
      xmlns="http://www.w3.org/2000/svg"
      overflow="hidden"
      className={className}
    >
      {/* Navy rounded-square background */}
      <path
        d="M487 259.667C487 240.521 502.521 225 521.667 225L596.333 225C615.479 225 631 240.521 631 259.667L631 334.333C631 353.479 615.479 369 596.333 369L521.667 369C502.521 369 487 353.479 487 334.333Z"
        stroke="#042433"
        strokeWidth="2"
        strokeMiterlimit={8}
        fill="#101B5A"
        fillRule="evenodd"
      />
      {/* Horizontal line — समतल / even ground */}
      <path
        d="M511 294C511 292.343 512.343 291 514 291L604 291C605.657 291 607 292.343 607 294L607 294C607 295.657 605.657 297 604 297L514 297C512.343 297 511 295.657 511 294Z"
        stroke="#27E4E4"
        strokeWidth="2"
        strokeMiterlimit={8}
        fill="#27E4E4"
        fillRule="evenodd"
      />
      {/* Triangle / person standing on that ground */}
      <path
        d="M536 337 559 300 582 337Z"
        stroke="#27E4E4"
        strokeWidth="2"
        strokeMiterlimit={8}
        fill="#27E4E4"
        fillRule="evenodd"
      />
    </svg>
  );
}
