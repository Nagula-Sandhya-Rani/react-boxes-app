const Box = (props) => {
  const { boxText, className } = props;
  return <p className={`box ${className}`}>{boxText}</p>;
};

const element = (
  <div className="main-heading d-flex flex-column justify-content-center align-items-center">
    <h1 className="boxes-heading">Boxes</h1>
    <div className="boxes-container d-flex flex-row justify-content-center">
      <Box boxText="Small" className="small-box" />
      <Box boxText="Medium" className="medium-box" />
      <Box boxText="Large" className="large-box" />
    </div>
  </div>
);

ReactDOM.render(element, document.getElementById("root"));
