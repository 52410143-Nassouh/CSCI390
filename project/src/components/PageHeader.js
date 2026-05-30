function PageHeader({ title, tagline, id }) {
  return (
    <header className="site-header">
      <h1 id={id}>{title}</h1>
      <p className="tagline">{tagline}</p>
    </header>
  );
}

export default PageHeader;
