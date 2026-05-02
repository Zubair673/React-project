function Main(props) {
  return (
    <div>
      <h1>{props.title}</h1>

      {props.data.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>{item.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default Main;