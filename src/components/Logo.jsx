export default function Logo({ className = 'w-10 h-10', variant = 'default', ...props }) {
  const src = variant === 'light' ? '/logo-light.png' : '/logo.png'
  return (
    <img
      src={src}
      alt="TAPASYA AI Logo"
      className={className}
      style={{ objectFit: 'contain' }}
      {...props}
    />
  )
}
