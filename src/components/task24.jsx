function ChildComponent({ title, value }) {
  return (
    <div style={{ border: "1px solid blue", padding: "15px", margin: "5px" }}>
      <h2>{title}</h2>
      <p>The value passed down is: **{value}**</p>
    </div>
  );
}

export default ChildComponent;
