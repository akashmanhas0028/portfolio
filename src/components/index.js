export const Section = ({ children, className = '', id = '' }) => {
    return (
        <section id={id} className={`section-padding ${className}`}>
            {children}
        </section>
    )
}

export const Container = ({ children, className = '' }) => {
    return <div className={`container-max ${className}`}>{children}</div>
}

export const Button = ({
    href,
    children,
    variant = 'primary',
    onClick,
    target = '_self',
    className = ''
}) => {
    if (href) {
        return (
            <a
                href={href}
                target={target}
                className={`${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`}
            >
                {children}
            </a>
        )
    }

    return (
        <button
            onClick={onClick}
            className={`${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`}
        >
            {children}
        </button>
    )
}
