import { useId, type SVGProps } from 'react';

/** The Mue logo in one colour, taken from the text around it. The photos are cut out of the circle. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  const mask = useId();

  return (
    <svg viewBox="0 0 500 500" fill="none" aria-hidden {...props}>
      <mask id={mask}>
        <circle cx="250" cy="250" r="250" fill="white" />
        <g fill="black">
          <path d="M283.648 159.326V185.963H341.262V243.117H368.138V159.326H283.648Z" />
          <path d="M302.745 247.788H278.932V271.573H256.96V247.788H233.13V225.858H256.96V202.091H278.932V225.858H302.745V247.788ZM334.876 191.135H277.397V171.196H181.004V302.469H354.871V248.52H334.876V191.135Z" />
          <path d="M175.023 195.633H156.562V326.906H330.429V308.43H175.023V195.633Z" />
          <path d="M150.586 220.071H132.125V351.344H305.992V332.867H150.586V220.071Z" />
        </g>
      </mask>
      <rect width="500" height="500" fill="currentColor" mask={`url(#${mask})`} />
    </svg>
  );
}
