type TBrandLogoProps = {
    width?: number;
    height?: number;
    fill?: string;
    className?: string;
};

export const BrandLogo = ({ width = 180, height = 42, fill = 'currentColor', className = '' }: TBrandLogoProps) => (
    <svg
        width={width}
        height={height}
        viewBox='0 0 180 42'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className={className}
        aria-label='Metric Trade powered by Deriv'
        role='img'
    >
        <path
            d='M10 27 17 11l7 7 7-10 7 19'
            stroke='#33D6FF'
            strokeWidth='3'
            strokeLinecap='round'
            strokeLinejoin='round'
        />
        <path d='M10 31h28' stroke='#8B5CF6' strokeWidth='3' strokeLinecap='round' />
        <text
            x='49'
            y='22'
            fill={fill}
            fontFamily='Inter, Arial, sans-serif'
            fontSize='15'
            fontWeight='800'
            letterSpacing='1.6'
        >
            METRIC
        </text>
        <text
            x='49'
            y='36'
            fill='#B45CFF'
            fontFamily='Inter, Arial, sans-serif'
            fontSize='11'
            fontWeight='700'
            letterSpacing='2.4'
        >
            TRADE
        </text>
        <text
            x='115'
            y='35'
            fill='#9796B9'
            fontFamily='Inter, Arial, sans-serif'
            fontSize='6.5'
            fontWeight='600'
            letterSpacing='.7'
        >
            POWERED BY DERIV
        </text>
    </svg>
);
