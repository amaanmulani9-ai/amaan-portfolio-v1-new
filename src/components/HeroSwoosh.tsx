export function HeroSwoosh() {
  return (
    <div aria-hidden="true" className="hero-swoosh">
      <svg fill="none" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg">
        <path
          className="swoosh-path swoosh-path-one"
          d="M180 250C250 208 332 196 416 216C474 230 528 244 582 238"
        />
        <path
          className="swoosh-path swoosh-path-two"
          d="M210 286C284 230 380 216 490 242C546 256 592 278 626 304"
        />
        <path
          className="swoosh-path swoosh-path-three"
          d="M266 168C326 128 386 112 454 126C500 136 540 160 574 198"
        />
      </svg>
    </div>
  );
}
