function Navbar(props) {
  return (
    <nav>
      <h2>{props.brand}</h2>

      <ul>
        {props.links.map((item, index) => (
          <li key={index}>{item.name}</li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;