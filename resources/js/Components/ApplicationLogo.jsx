import LexosLogo from '@/Components/LexosLogo';

/**
 * ApplicationLogo - Wrapper that renders the HnH Consulting branded logo.
 * Props forwarded for backwards-compatibility (className, etc.).
 * The 'variant' prop can be 'dark' (default) or 'light'.
 */
export default function ApplicationLogo({ variant = 'dark', size = 'sm', showWordmark = true, ...props }) {
    return (
        <LexosLogo
            variant={variant}
            size={size}
            showWordmark={showWordmark}
            className={props.className}
        />
    );
}
