import { useEffect, useState } from 'react'

export const useCustomCursor = () => {
    useEffect(() => {
        const cursor = document.getElementById('cursor')
        const ring = document.getElementById('cursorRing')

        if (!cursor || !ring) return

        let mx = 0,
            my = 0,
            rx = 0,
            ry = 0

        const handleMouseMove = (e) => {
            mx = e.clientX
            my = e.clientY
            cursor.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`
        }

        const animateRing = () => {
            // Smoother interpolation for ring
            rx += (mx - rx) * 0.15
            ry += (my - ry) * 0.15
            ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
            requestAnimationFrame(animateRing)
        }

        document.addEventListener('mousemove', handleMouseMove)
        animateRing()

        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])
}

export const useRevealOnScroll = () => {
    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal')
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, i) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('visible')
                        }, i * 80)
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.12 }
        )

        reveals.forEach((el) => observer.observe(el))

        return () => {
            reveals.forEach((el) => observer.unobserve(el))
        }
    }, [])
}

export const useScrollNavbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return isScrolled
}

return isScrolled
            }
