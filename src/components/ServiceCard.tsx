type ServiceCardProps = {
  badge: string
  title: string
  description: string
  details: string
  highlights: string[]
}

export function ServiceCard({
  badge,
  title,
  description,
  details,
  highlights,
}: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card__header">
        <span className="service-card__badge">{badge}</span>
        <h3>{title}</h3>
      </div>
      <div className="service-card__copy">
        <p>{description}</p>
        <p>{details}</p>
      </div>
      <div className="service-card__chips">
        {highlights.map((highlight) => (
          <span key={highlight} className="chip">
            {highlight}
          </span>
        ))}
      </div>
      <a className="service-card__link" href="#footer">
        Contact Us
      </a>
    </article>
  )
}
