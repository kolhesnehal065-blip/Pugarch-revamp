import useReveal from '../hooks/useReveal'
export default function Reveal({ children, delay = 0, as: T = 'div', className = '', dir = 'up' }) {
  const [ref, shown] = useReveal()
  return <T ref={ref} className={`reveal ${dir} ${shown ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</T>
}
