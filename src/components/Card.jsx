export default function Card({ title, children, className = '' }) {
  const classes = className ? `card ${className}` : 'card'

  return (
    <section className={classes}>
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-body">{children}</div>
    </section>
  )
}
